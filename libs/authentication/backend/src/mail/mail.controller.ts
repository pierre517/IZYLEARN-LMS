import { Candidacy, isAbstractUser } from '@izylearn/shared/models'
import { BackendMessage } from '@izylearn/webapp/notifications'
import { Body, Controller, HttpStatus, Post, Req, Res } from '@nestjs/common'
import { Request, Response } from 'express'
import { MailService } from './mail.service'

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}
  /**
   * permet de créer un token pour mail de confirmation suite à une candidature d'un utilisateur
   * @param account
   * @param req
   * @param res
   */
  @Post('mailConfirmation')
  getTokenForConfirmationMail(
    @Body() candidacy: Candidacy,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const token = this.mailService.generateTokenForConfirmationMail(candidacy)
    res.status(HttpStatus.CREATED).json(token)
  }

  /**
   * permet de vérifier le jwt et d'extraire l'uuid du payload depuis le token du mail de confirmation
   * @param body token:string
   * @param req
   * @param res
   */
  @Post('validationMail')
  validationMail(
    @Body() body: { token: string },
    @Req() req: Request,
    @Res() res: Response
  ) {
    const isValid = this.mailService.verifyToken(body.token)
    if (isValid) {
      const payload = this.mailService.getPayload(body.token)
      res.status(HttpStatus.OK).json({
        message: '',
        operation: 'RECUPERATION',
        state: 'INFO',
        status: 200,
        payload: isAbstractUser(payload) ? payload.accountUuid : payload.uuid,
      } as BackendMessage)
    } else {
      res
        .status(HttpStatus.FORBIDDEN)
        .json({ error: "le jwt n'est pas reconnu" })
    }
  }
}
