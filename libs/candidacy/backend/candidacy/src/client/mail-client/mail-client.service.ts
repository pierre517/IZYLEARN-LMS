import { environment } from '@izylearn/backend/shared'
import { Candidacy } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'

@Injectable()
export class MailClientService {
  public sendMail(token: string, candidacy: Candidacy) {
    const route = 'https://localhost:6699/#/register-candidacy?token=' + token
    this.httpClient
      .post(environment.mailBaseURL + '/api-mail/validation', {
        lien: route,
        candidacy: candidacy,
      })
      .subscribe()
  }

  constructor(private httpClient: HttpService) {}
}
