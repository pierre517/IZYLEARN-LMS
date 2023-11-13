import { IzyIncorrectDataException } from '@izylearn/backend/izy-exception'
import { Candidacy } from '@izylearn/shared/models'
import { Body, Controller, Delete, Logger, Post, Query, Req, Res } from '@nestjs/common'
import { Request, Response } from 'express'
import { CandidacyRepositoryService } from '../candidacy-repository/candidacy-repository.service'
import { AccountClientService } from '../client/account-client/account-client.service'
import { AuthClientService } from '../client/auth-client/auth-client.service'
import { MailClientService } from '../client/mail-client/mail-client.service'

@Controller('api-candidacy')
export class ApiCandidacyController {

  constructor(
    private candidacyService: CandidacyRepositoryService,
    private accountClient: AccountClientService,
    private mailClient: MailClientService,
    private authClient: AuthClientService) {
    Logger.warn('api candidacy launch')
  }

  @Post("/new")
  async createCandidacy(
    @Body() candidacy: Candidacy,
    @Req() req: Request,
    @Res() res: Response
  ) {
    if (candidacy.email === "" || candidacy.lastname ==="") {
      throw new IzyIncorrectDataException("candidacy")
    }
    const account = await this.accountClient.createAccount(candidacy)
    candidacy.uuidAccount = account.uuid
    this.candidacyService.create(candidacy)
    const token = await this.authClient.getToken(candidacy)
    this.mailClient.sendMail(token, candidacy)
    res.status(200).json("Votre demande est en cours de traitement. Un mail de confirmation vous sera envoyé sous 24h ")
  }


  @Delete()
  removeCandidacy(
    @Query('uuid') uuid: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    if (uuid ==="") {
      throw new IzyIncorrectDataException("candidacy")
    }
    this.candidacyService.remove(uuid)
    res.status(200).json("suppression ok")
  }

  @Post()
  updateCandidacy(
    @Body() candidacy: Candidacy,
    @Req() req: Request,
    @Res() res: Response
  ) {
    if (candidacy.email === "" || candidacy.lastname ==="") {
      throw new IzyIncorrectDataException("candidacy")
    }
    this.candidacyService.update(candidacy)
    res.status(200).json("update ok")
  }

}
