import { Account, Profile } from '@izylearn/shared/models'
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Logger,
  Param,
  ParseArrayPipe,
  Post,
  Put,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common'
import { Request, Response } from 'express'
import { AuthClientService } from '../auth/auth-client/auth-client.service'
import { AppService } from './app.service'
import { AuthorizationGuard } from './authorization.guard'

@Controller()
@UseGuards(AuthorizationGuard)
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly client: AuthClientService
  ) {}

  @Get()
  getData() {
    Logger.error('coucou')
    return [
      {
        designation: 'accounts',
        method: 'GET',
        url: '/accounts',
      },
      {
        designation: 'profiles',
        method: 'GET',
        url: '/profiles',
      },
      {
        designation: 'features',
        method: 'GET',
        url: '/features',
      },
    ]
  }

  @Get('accounts')
  getAccounts(@Req() req: Request, @Res() res: Response) {
    const accounts = this.appService.findAccount()
    if (accounts) res.status(HttpStatus.OK).json(accounts)
    else res.status(HttpStatus.NOT_FOUND).json({})
  }

  @Get('accounts/:uuid')
  getAccount(
    @Param('uuid') uuid: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const account = this.appService.findAccount(uuid)
    if (account) res.status(HttpStatus.OK).json(account)
    else res.status(HttpStatus.NOT_FOUND).json({})
  }

  @Post('accounts')
  createOrUpdateAccount(@Body() account: Account, @Res() res: Response) {
    const result = this.appService.createOrUpdateAccount(account) as any
    if (result.error) {
      res.status(HttpStatus.BAD_REQUEST).json(result)
    } else {
      this.client
        .sendAccount(result)
        .then(() => {
          res.status(HttpStatus.CREATED).json(result)
        })
        .catch((err) => {
          Logger.warn(err, 'Account not created')
        })
    }
  }

  @Delete('accounts')
  deleteAccount(
    @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
    uuids: string[],
    @Res() res: Response
  ) {
    const result = this.appService.deleteAccounts(uuids)

    this.client
      .removeAccounts(result.removed)
      .then((r) => {
        if (result.notRemoved.length === 0) res.status(HttpStatus.OK).json(true)
        else res.status(HttpStatus.PARTIAL_CONTENT).json(result.notRemoved)
      })
      .catch(() => {
        res.status(HttpStatus.NOT_FOUND).send()
      })
  }

  @Put('accounts/:uuid/profiles')
  setProfiles(
    @Param('uuid') uuid: string,
    @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
    uuids: string[]
  ) {
    this.appService.setProfiles(uuid, uuids)
  }

  @Get('profiles')
  getProfiles(@Req() req: Request, @Res() res: Response) {
    const profiles = this.appService.findProfile()
    if (profiles) res.status(HttpStatus.OK).json(profiles)
    else res.status(HttpStatus.NOT_FOUND).json({})
  }

  @Post('profiles')
  createProfile(@Body() profile: Profile, @Res() res: Response) {
    const result = this.appService.createProfile(profile)
    if (result) res.status(HttpStatus.CREATED).json(result)
    else res.status(HttpStatus.NO_CONTENT).json({})
  }

  @Delete('profiles')
  deleteProfile(@Query('uuid') uuid: string, @Res() res: Response) {
    const result = this.appService.deleteProfile(uuid)
    if (result) res.status(HttpStatus.OK).send()
    else res.status(HttpStatus.NOT_FOUND).send()
  }

  @Put('profiles/:uuid/features')
  setFeatures(
    @Param('uuid') uuid: string,
    @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
    uuids: string[]
  ) {
    this.appService.setFeatures(uuid, uuids)
  }

  @Get('features')
  getFeatures(@Req() req: Request, @Res() res: Response) {
    const features = this.appService.findFeature()
    if (features) res.status(HttpStatus.OK).json(features)
    else res.status(HttpStatus.NOT_FOUND).json({})
  }
}
