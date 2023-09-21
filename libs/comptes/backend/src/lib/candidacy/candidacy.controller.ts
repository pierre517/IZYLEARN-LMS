import { Account } from '@izylearn/shared/models'
import { Body, Controller, HttpStatus, Logger, Post, Res } from '@nestjs/common'
import { Response } from 'express'
import { AppService } from '../app/app.service'
import { AuthClientService } from '../auth/auth-client/auth-client.service'

@Controller('candidacy')
export class CandidacyController {
  constructor(
    private readonly appService: AppService,
    private readonly client: AuthClientService
  ) {}

  @Post('/new')
  createAccount(@Body() account: Account, @Res() res: Response) {
    const profil = this.appService.getTraineeProfile()
    account.profiles.push(profil)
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
}
