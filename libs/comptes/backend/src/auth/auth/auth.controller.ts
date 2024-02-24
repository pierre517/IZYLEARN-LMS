import {
  Account,
  isProfile,
  LoggedUser,
  Profile,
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
} from '@nestjs/common'
import { Request, Response } from 'express'
import { AccountsRepositoryService } from '../../accounts/accounts-repository.service'
import { ProfilesRepositoryService } from '../../profiles/profiles-repository.service'

@Controller('auth')
// @UseGuards(AuthClientGuard)
export class AuthController {
  constructor(
    private accountService: AccountsRepositoryService,
    private profileService: ProfilesRepositoryService
  ) {}

  @Get('isInitialAccountExists')
  async isInitialAccountExists(@Req() req: Request, @Res() res: Response) {
    if (!(await this.accountService.emptyAccounts())) {
      res.status(HttpStatus.OK).json()
    } else {
      res.status(HttpStatus.NO_CONTENT).json()
    }
  }

  @Post('admin')
  async createAdmin(@Body() admin: Account, @Res() res: Response) {
    const profile = await this.profileService.getAdminProfile()
    if (profile) admin.profiles.push(profile)
    const account = await this.accountService.createAccount(admin)
    res.status(HttpStatus.CREATED).json(account)
  }

  @Get('profiles')
  getProfiles(@Query('username') username: string) {
    return this.accountService.findAccountProfilesByUsername(username) || []
  }

  @Get('features')
  async getFeatures(@Query('profileUuid') profileUuid: string) {
    const profile = (await this.profileService.findProfile(
      profileUuid
    )) as Profile
    if (isProfile(profile)) {
      return profile.features.map((fea) => fea.uuid)
    }
    return []
  }

  @Get('accounts')
  async getUserProfile(
    @Query('uuid') uuid: string,
    @Query('profile_uuid') profileUuid: string
  ) {
    const user = (await this.accountService.findAccount(uuid)) as Account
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
  async isAccountExists(@Query('uuid') uuid: string) {
    const user = (await this.accountService.findAccount(uuid)) as Account
    if (user) return true
    else return false
  }

  @Get('isActive')
  async isActive(@Query('uuid') uuid: string) {
    return (await this.accountService.findAccount(uuid)) as Account
  }
}
