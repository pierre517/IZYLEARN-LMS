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
    try {
        const account = await this.candidacyService.createAccount(candidacy)
        candidacy.uuidAccount = account.uuid
        const result = this.candidacyService.create(candidacy)
        if(result.state === 'SUCCESS'){
          const token = await this.candidacyService.getToken(candidacy)
          const route = this.candidacyService.sendMail(token)
          res.status(200).json("Un mail de confirmation vous a été envoyer, merci d'utiliser le lien pour finaliser votre inscription "+route)
        }
      } catch (error) {
        res.status(500).json({"error":error})
      }
  }


  @Delete()
  removeCandidacy(
    @Query('uuid') uuid: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const message = this.candidacyService.remove(uuid)
    res.status(message.status).json(message)
  }

  @Post()
  updateCandidacy(
    @Body() candidacy: Candidacy,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const message = this.candidacyService.update(candidacy)
    res.status(message.status).json(message)
  }
}
