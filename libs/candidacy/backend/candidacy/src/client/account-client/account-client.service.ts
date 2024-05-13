import { environment } from '@izylearn/backend/shared'
import { Account, Candidacy, createClearAccount } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { lastValueFrom } from 'rxjs'

@Injectable()
export class AccountClientService {
  async createAccount(candidacy: Candidacy): Promise<Account> {
    try {
      const account: Account = createClearAccount()
      account.email = candidacy.email
      account.username = candidacy.lastname
      return (
        await lastValueFrom(
          this.httpClient.post<Account>(
            environment.accountBaseURL + '/candidacy/new',
            account,
            {
              headers: {
                origin: environment.candidacyBaseURL,
              },
            }
          )
        )
      ).data
    } catch (error) {
      throw new Error()
    }
  }

  constructor(private httpClient: HttpService) {}
}
