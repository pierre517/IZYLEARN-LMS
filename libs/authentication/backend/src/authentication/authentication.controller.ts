import { UserProfile } from '@izylearn/shared/models'
import { Body, Controller, Get, HttpStatus, Post, Res } from '@nestjs/common'
import { Response } from 'express'
import { AccountsClientService } from '../accounts/accounts-client/accounts-client.service'
import { UsersRepositoryService } from '../lib/users-repository.service'

@Controller()
export class AuthenticationController {
  constructor(
    private readonly usersService: UsersRepositoryService,
    private readonly accountsClient: AccountsClientService
  ) {}

  /**
   * Requete reçue pour username/password (génère un token pour les requetes de choix de profil)
   * @param credentials
   * @param res
   */
  @Post('login')
  async login(
    @Body()
    credentials: {
      username: string
      password: string
    },
    @Res()
    res: Response<{
      jwt: string
      userProfile: UserProfile
    }>
  ) {
    try {
      const userUuid = await this.usersService.signin(credentials)

      const userProfile = await this.accountsClient.getUserProfile(userUuid)

      const jwt = await this.usersService.login(userProfile)
      res.status(HttpStatus.OK).json({
        jwt,
        userProfile,
      })
    } catch (e: any) {
      res.status(HttpStatus.NOT_ACCEPTABLE).json(e)
    }
  }

  @Get('check')
  check() {
    return 'ok'
  }
}
