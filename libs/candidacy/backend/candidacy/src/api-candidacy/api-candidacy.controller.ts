import { IzyIncorrectDataException } from '@izylearn//backend//izy-exception'
import { Candidacy } from '@izylearn/shared/models'
import { Body, Controller, Delete, Logger, Post, Query, Req, Res } from '@nestjs/common'
import { Request, Response } from 'express'
import { CandidacyRepositoryService } from '../candidacy-repository/candidacy-repository.service'

@Controller('api-candidacy')
export class ApiCandidacyController {

  constructor(private candidacyService: CandidacyRepositoryService) {
    Logger.warn('api candidacy launch')
  }

  @Post("/new")
  async createCandidacy(
    @Body() candidacy: Candidacy,
    @Req() req: Request,
    @Res() res: Response
  ) {
    if (candidacy.email ==="" || candidacy.lastname ==="" )
      { throw new IzyIncorrectDataException("candidacy") }
    const account = await this.candidacyService.createAccount(candidacy)
    candidacy.uuidAccount = account.uuid
    this.candidacyService.create(candidacy)
    const token = await this.candidacyService.getToken(candidacy)
    this.candidacyService.sendMail(token, candidacy)
    res.status(200).json("Votre demande est en cours de traitement. Un mail de confirmation vous sera envoyé sous 24h ")
  }


  @Delete()
  removeCandidacy(
    @Query('uuid') uuid: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    if (uuid ==="")
      { throw new IzyIncorrectDataException("uuid candidacy") }
    const message = this.candidacyService.remove(uuid)
    res.status(message.status).json(message)
  }

  @Post()
  updateCandidacy(
    @Body() candidacy: Candidacy,
    @Req() req: Request,
    @Res() res: Response
  ) {
    if (candidacy.email || candidacy.lastname ==="")
      { throw new IzyIncorrectDataException("candidacy") }
    const message = this.candidacyService.update(candidacy)
    res.status(message.status).json(message)
  }

}
