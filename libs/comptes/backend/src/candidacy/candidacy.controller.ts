import { Account } from '@izylearn/shared/models'
import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common'
import { Response } from 'express'
import { AccountsRepositoryService } from '../accounts/accounts-repository.service'
import { AuthClientService } from '../auth/auth-client/auth-client.service'
import { ProfilesRepositoryService } from '../profiles/profiles-repository.service'

@Controller('candidacy')
export class CandidacyController {
  constructor(
    private readonly client: AuthClientService,
    private readonly accountService: AccountsRepositoryService,
    private readonly profileService: ProfilesRepositoryService
  ) {}

  @Post('/new')
  async createAccount(@Body() account: Account, @Res() res: Response) {
    const profil = await this.profileService.getTraineeProfile()
    account.profiles.push(profil)
    const result = this.accountService.createAccount(account) as any
    if (result.error) {
      res.status(HttpStatus.BAD_REQUEST).json(result)
    } else {
      this.client.sendAccount(result)
      res.status(HttpStatus.CREATED).json(result)
    }
  }
}
