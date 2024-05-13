import { environment } from '@izylearn/backend/shared'
import { AbstractUser, Account } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { catchError, lastValueFrom, map, of } from 'rxjs'

@Injectable()
export class AuthClientService {
  constructor(private httpClient: HttpService) {}

  async test(): Promise<string[]> {
    return (await lastValueFrom(this.httpClient.get(''))).data
  }

  async getProfile(uuid: string): Promise<string> {
    return lastValueFrom(
      this.httpClient
        .get(environment.authBaseURL + '/user-profile', {
          headers: {
            origin: environment.accountBaseURL,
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
            accountUuid: account.uuid,
            username: account.username,
          } as AbstractUser,
          {
            headers: {
              origin: environment.accountBaseURL,
            },
          }
        )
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

  /**
   * Account ne gère pas les comptes connectés on envoie juste la liste pour clean la persistance.
   * on pourra remplacer l'appel http par un AMQP (pas besoin de retours de traitement)
   *
   * @param uuids
   * @returns
   * Si la suppression à échouée il faut logguer et donner la main a une tache qui tentera de refaire le traitement.
   */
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
