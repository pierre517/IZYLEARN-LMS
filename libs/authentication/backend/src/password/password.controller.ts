import { AbstractUser } from '@izylearn/shared/models'
import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  Req,
  Res,
} from '@nestjs/common'
import { Request, Response } from 'express'
import { PasswordService } from './password.service'

@Controller()
export class PasswordController {
  constructor(private readonly passwordService: PasswordService) {}
  /**
   * permet de mettre à jour le mot de passe de l'utilisateur passé dans le corps de la requete
   * @param user
   * @param req
   * @param res
   */
  @Post('create-password')
  async createPassword(
    @Body() user: AbstractUser,
    @Req() req: Request,
    @Res() res: Response
  ) {
    try {
      await this.passwordService.createPassword(user)
      res.status(HttpStatus.OK).json({
        redirect: '/login',
      })
    } catch {
      res.status(HttpStatus.NOT_MODIFIED).json()
    }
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
  async renewPassword(
    @Body() user: AbstractUser,
    @Req() req: Request,
    @Res() res: Response
  ) {
    try {
      const token = await this.passwordService.generateTokenFroRenewPassword(
        user
      )
      if (token) {
        res.status(HttpStatus.OK).json({
          renewtoken: token,
          redirect: '/change-password',
        })
      } else {
        res.status(HttpStatus.BAD_REQUEST).send()
      }
    } catch (e) {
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
      this.passwordService.verifyToken(req.headers.authorization.split(' ')[1])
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
  async changePassword(
    @Body() user: AbstractUser,
    @Req() req: Request,
    @Res() res: Response
  ) {
    try {
      await this.passwordService.changePassword(user)
      res.status(HttpStatus.CREATED).json({
        redirect: '/login',
      })
    } catch (e) {
      res.status(HttpStatus.NOT_MODIFIED).json({
        redirect: '/',
      })
    }
  }
}
