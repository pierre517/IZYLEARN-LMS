import { Candidacy } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { environment } from '../../../../environments/environment'

@Injectable()
export class MailClientService {

  public sendMail(token: string, candidacy: Candidacy) {
    const route = 'https://localhost:6699/#/register-candidacy?token=' + token
    this.httpClient
      .post(environment.apiMail + '/api-mail/validation', {
        lien: route,
        candidacy: candidacy,
      })
      .subscribe()
  }

  constructor(private httpClient: HttpService) { }


}
