import { Candidacy } from '@izylearn/shared/models'
import { MailerService } from '@nestjs-modules/mailer'
import { Injectable } from '@nestjs/common'

@Injectable()
export class MailRepositoryService {
  constructor(private readonly mailerService: MailerService) {}

  public sendMailConfirmation(data: { lien: string, candidacy: Candidacy }): void {

    this.mailerService
      .sendMail({
        to: data.candidacy.email,
        from: 'contact@izylearn.online',
        subject: 'IZYLEARN - Validation de votre candidature',
        text: 'Mail de confirmation ici je rajouterais la route que je passe dans le console.log',
        html: `<b> Bonjour ${data.candidacy.lastname} ${data.candidacy.firstname} , afin de valider votre candidature merci de suivre le lien suivant et de créer votre mot de passe <br><a href="${data.lien}"> ${data.lien}</a></b>`,
      })
  }
}
