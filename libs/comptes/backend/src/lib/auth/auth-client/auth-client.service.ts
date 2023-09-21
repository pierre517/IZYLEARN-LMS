import { Account } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { catchError, lastValueFrom, map, of } from 'rxjs'
import { environment } from '../../environments/environment'

@Injectable()
export class AuthClientService {
  constructor(private httpClient: HttpService) {}

  async getProfile(uuid: string): Promise<string> {
    return lastValueFrom(
      this.httpClient
        .get(environment.authBaseURL + '/user-profile', {
          headers: {
            origin: environment.baseURL,
          },
          params: {
            uuid,
          },
        })
        .pipe(map((res: AxiosResponse<string>) => (res.data as any).uuid))
        .pipe(catchError((err) => ''))
    )
  }

  async sendAccount(account: Account): Promise<boolean> {
    return lastValueFrom(
      this.httpClient
        .post(
          environment.authBaseURL + '/user',
          {
            uuid: account.uuid,
            password: account.password,
            username: account.username,
          } as Pick<Account, 'uuid' | 'username' | 'password'>,
          {
            headers: {
              origin: environment.baseURL,
            },
          }
        )
        .pipe(
          map((res: AxiosResponse) => {
            console.log('error ajout user', res)

            return true
          })
        )
        .pipe(
          catchError((err: AxiosResponse) => {
            console.log('error ajout user', err)
            return of(false)
          })
        )
    )
  }

  async removeAccounts(uuids: string[]): Promise<boolean> {
    return lastValueFrom(
      this.httpClient
        .delete(environment.authBaseURL + '/users', {
          params: {
            uuids,
          },
        })
        .pipe(
          map((res: AxiosResponse) => {
            return true
          })
        )
        .pipe(
          catchError((err: AxiosResponse) => {
            return of(false)
          })
        )
    )
  }
}
