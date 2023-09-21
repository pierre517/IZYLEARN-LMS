import {
  Account,
  Accounts,
  isProfile,
  LoggedUser,
  Profiles,
} from '@izylearn/shared/models'
import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  Query,
  Req,
  Res,
  UseGuards
} from '@nestjs/common'
import { Request, Response } from 'express'
import { AppService } from '../../app/app.service'
import { AuthClientGuard } from '../auth-client.guard'

@Controller('auth')
@UseGuards(AuthClientGuard)
export class AuthController {
  constructor(private appService: AppService) {}

  @Get('isInitialAccountExists')
  isInitialAccountExists(@Req() req: Request, @Res() res: Response) {
    if (this.appService.isAccounts()) {
      res.status(HttpStatus.OK).json()
    } else {
      res.status(HttpStatus.NO_CONTENT).json()
    }
  }

  @Post('admin')
  createAdmin(@Body() admin: Account, @Res() res: Response) {
    const profile = this.appService.getAdminProfile()
    if (profile) admin.profiles.push(profile)
    const account = this.appService.createOrUpdateAccount(admin)

    if (!(account as any).error) {
      res.status(HttpStatus.CREATED).json(account as Account)
    } else {
      res.status(HttpStatus.CONFLICT).json({})
    }
  }

  @Get('profiles')
  getProfiles(@Query('username') username: string) {
    const accounts = this.appService.findAccount() as Accounts
    const profiles = accounts.reduce<Profiles>((prev, curr) => {
      if (curr.username === username) return curr.profiles
    }, [])

    return profiles
  }

  @Get('features')
  getFeatures(@Query('profileUuid') profileUuid: string) {
    const profile = this.appService.findProfile(profileUuid)
    if (isProfile(profile)) {
      return profile.features.map((fea) => fea.uuid)
    }
    return []
  }

  @Get('accounts')
  getUserProfile(
    @Query('uuid') uuid: string,
    @Query('profile_uuid') profileUuid: string
  ) {
    const user = this.appService.findAccount(uuid) as Account
    const profile = user.profiles.find((p) => p.uuid === profileUuid)
    if (profile) {
      return {
        uuid: user.uuid,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        profile,
      } as LoggedUser
    }
  }

  @Get('accountExists')
  isAccountExists(@Query('uuid') uuid: string) {
    const user = this.appService.findAccount(uuid) as Account
    if (user) return true
    else return false
  }

  @Get('isActive')
  isActive(@Query('uuid') uuid: string) {
    return this.appService.findAccount(uuid) as Account
  }
}
