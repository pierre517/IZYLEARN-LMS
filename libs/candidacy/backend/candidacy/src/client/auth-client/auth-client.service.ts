import { IzyNotCreateException } from '@izylearn/backend/izy-exception'
import { Candidacy } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { lastValueFrom } from 'rxjs'
import { environment } from '../../../../environments/environment'
@Injectable()
export class AuthClientService {
  async getToken(candidacy: Candidacy): Promise<string> {
    try {
      return (await lastValueFrom(
        this.httpClient.post<string>(
          environment.apiAuth + '/mailConfirmation',
          candidacy
        )
      )).data

    } catch (error) {
      throw new IzyNotCreateException("tokenMail")
    }
  }

  constructor(private httpClient: HttpService) { }
}
