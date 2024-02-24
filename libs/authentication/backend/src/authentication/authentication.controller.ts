import { isProfiles, UserProfile } from '@izylearn/shared/models'
import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common'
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
  @Post('signin')
  async signin(
    @Body()
    credentials: {
      username: string
      password: string
    },
    @Res()
    res: Response<{
      uuid: string
      jwt: string
      profiles: {
        uuid: string
        designation: string
      }[]
    }>
  ) {
    try {
      const result = await this.usersService.signin(credentials)
      const profiles = await this.accountsClient.getProfiles(result.uuid)

      if (isProfiles(profiles) && profiles.length > 0) {
        res.status(HttpStatus.OK).json({
          uuid: result.uuid,
          jwt: result.jwt,
          profiles: profiles.map((p) =>
            Object.assign({}, { uuid: p.uuid, designation: p.designation })
          ),
        })
      } else {
        res.status(HttpStatus.NO_CONTENT).json()
      }
    } catch (e) {
      res.status(HttpStatus.NOT_ACCEPTABLE).json()
    }
  }

  /**
   * On se log à l'application sur un profil particulier (fin de la sequence d'authentification)
   * @param credentials
   * @param res
   */
  @Post('login')
  async login(
    @Body()
    credentials: {
      accountUuid: string
      profileUuid: string
    },
    @Res()
    res: Response<{
      jwt: string
      userProfile: UserProfile
    }>
  ) {
    const user = await this.accountsClient.getUserProfile(credentials)
    const payload = await this.usersService.login(user)
    res.json(payload)
  }
}
