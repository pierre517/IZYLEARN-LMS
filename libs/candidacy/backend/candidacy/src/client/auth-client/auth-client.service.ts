import { IzyNotCreateException } from '@izylearn/backend/izy-exception'
import { environment } from '@izylearn/backend/shared'
import { Candidacy } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { lastValueFrom } from 'rxjs'
@Injectable()
export class AuthClientService {
  async getToken(candidacy: Candidacy): Promise<string> {
    try {
      return (
        await lastValueFrom(
          this.httpClient.post<string>(
            environment.authBaseURL + '/mailConfirmation',
            candidacy
          )
        )
      ).data
    } catch (error) {
      throw new IzyNotCreateException('tokenMail')
    }
  }

  constructor(private httpClient: HttpService) {}
}
