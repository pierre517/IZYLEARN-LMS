import { Account } from '@izylearn/shared/models'
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  ParseArrayPipe,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common'

import { Request, Response } from 'express'

import { AppService } from './app.service'
import { AuthClientAccountsService } from './auth-client-accounts/auth-client-accounts.service'
import { AbstractLoggedUser, AbstractUser } from './models'

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly client: AuthClientAccountsService
  ) {}

  @Get('profiles')
  getProfiles(
    @Query('username') username: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const profiles = this.appService.getProfiles(username)
    if (profiles && profiles[0] !== undefined) {
      res.status(HttpStatus.OK).json(profiles)
    } else {
      res.status(HttpStatus.NO_CONTENT).json([])
    }
  }

  /**
   * Permet de se logger au système
   * @param account
   * @param req
   * @param res
   */
  @Post('login')
  async signin(
    @Body() user: AbstractUser,
    @Query('profile') uuid: string,
    @Res() res: Response
  ) {
    const logged = this.appService.checkCredentials(user)
    this.client
      .getFeatures(uuid)
      .then((uuids: string[]) => {
        const loggedUser = logged as AbstractLoggedUser
        loggedUser.features = uuids
        loggedUser.profile_uuid = uuid
        const token = this.appService.addLoggedUser(loggedUser)
        res.status(HttpStatus.ACCEPTED).json({
          uuid: logged.uuid,
          token,
        })
      })
      .catch((err) => {
        res.status(HttpStatus.FORBIDDEN).json({
          redirect: '/login',
          message: 'bad credentials',
        })
      })
  }

  @Get('user-profile')
  getUserProfile(@Req() req: Request, @Res() res: Response) {
    if (req.headers.authorization) {
      this.client
        .getUserProfile(req.headers.authorization.split(' ')[1])
        .then((result) => {
          res.status(HttpStatus.OK).json(result)
        })
    }
  }
  /**
   * Permet de pouvoir initialiser l'application avec l'administrateur par défaut
   * @param admin reçoit les identifiants venant du formulaire de création de l'administrateur
   * @param req
   * @param res
   */
  @Post('firstLaunch')
  first(@Body() admin: Account, @Req() req: Request, @Res() res: Response) {
    this.client
      .createAdmin(admin)
      .then((response) => {
        const status = response ? HttpStatus.CREATED : HttpStatus.CONFLICT
        res.status(status).json({
          redirect: '/login',
        })
      })
      .catch((err) => {
        res.status(HttpStatus.NOT_ACCEPTABLE).json({
          redirect: '/login',
        })
      })
  }

  @Post('user')
  setUser(@Body() user: AbstractUser, @Res() res: Response) {
    if (this.appService.persistUser(user))
      res.status(HttpStatus.CREATED).json(true)
    else res.status(HttpStatus.BAD_REQUEST).json(false)
  }

  @Delete('users')
  deleteUsers(
    @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
    uuids: string[]
  ) {
    this.appService.removeUsers(uuids)
    return { result: true }
  }

  /**
   * Permet de verifier le token fourni dans l'entête Authorization
   * les requests viennent des fronts comme des api
   * @param req
   * @param res
   */
  @Get('check')
  checkToken(@Req() req: Request, @Res() res: Response) {
    if (
      req.headers.authorization &&
      this.appService.verifyToken(req.headers.authorization.split(' ')[1])
    )
      res.status(HttpStatus.OK).json({
        message: 'ok',
      })
    else
      res.status(HttpStatus.UNAUTHORIZED).json({
        message: 'error',
      })
  }

  /**
   * génère un token pour le changement de mot de passe de l'utilisateur passé dans le corps de la requete
   *
   *
   * @param account
   * @param req
   * @param res
   */
  @Post('renew-password')
  renewPassword(
    @Body() account: Account,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const token = this.appService.generateTokenFroRenewPassword(account)
    if (token) {
      res.status(HttpStatus.OK).json({
        renewtoken: token,
        redirect: '/change-password',
      })
    } else {
      res.status(HttpStatus.BAD_REQUEST).send()
    }
  }

  /**
   * cet endpoint peut être utilisé pour afficher le formulaire de changement de mot de passe
   * @param req
   * @param res
   */
  @Get('verify-renewpassword')
  verifyRenewPassword(@Req() req: Request, @Res() res: Response) {
    if (
      req.headers.authorization &&
      this.appService.verifyToken(req.headers.authorization.split(' ')[1])
    ) {
      res.status(HttpStatus.OK).send()
    } else {
      res.status(HttpStatus.FORBIDDEN).send()
    }
  }

  /**
   * permet de mettre à jour le mot de passe de l'utilisateur passé dans le corps de la requete
   * @param account
   * @param req
   * @param res
   */
  @Post('change-password')
  changePassword(
    @Body() account: Account,
    @Req() req: Request,
    @Res() res: Response
  ) {
    if (
      req.headers.authorization &&
      this.appService.verifyToken(req.headers.authorization.split(' ')[1]) &&
      this.appService.changePassword(account)
    ) {
      res.status(HttpStatus.CREATED).json({
        redirect: '/login',
      })
    } else {
      res.status(HttpStatus.NOT_MODIFIED).send()
    }
  }
}
