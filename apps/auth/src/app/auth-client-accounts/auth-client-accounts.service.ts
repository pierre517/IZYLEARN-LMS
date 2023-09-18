import { Account, Profiles } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { catchError, lastValueFrom, map, of } from 'rxjs'
import { environment } from '../../environments/environment'
import { AppService } from '../app.service'
import { AbstractLoggedUser, AbstractUser, UserProfile } from '../models'

@Injectable()
export class AuthClientAccountsService {
  constructor(
    private httpClient: HttpService,
    private appService: AppService
  ) { }

  async isInitialAccountExists(): Promise<boolean> {
    console.log(environment)

    return lastValueFrom<boolean>(
      this.httpClient
        .get(environment.apiAccountsBaseURL + '/auth/isInitialAccountExists', {
          headers: {
            origin: environment.baseURL,
          },
        })
        .pipe(
          map((res: AxiosResponse) => {
            console.log('ok', res.status)

            if (res.status === 200) return true
            else return false
          })
        )
        .pipe(
          catchError((err: AxiosResponse) => {
            console.log('nok')

            return of(false)
          })
        )
    )
  }

  async getFeatures(profileUuid: string): Promise<string[]> {
    return lastValueFrom(
      this.httpClient
        .get(environment.apiAccountsBaseURL + '/auth/features', {
          headers: {
            origin: environment.baseURL,
          },
          params: {
            profileUuid: profileUuid,
          },
        })
        .pipe(
          map((res: AxiosResponse<string[]>) => {
            return res.data
          })
        )
        .pipe(
          catchError((err: any) => {
            return []
          })
        )
    )
  }

  async createAdmin(admin: Account): Promise<boolean> {
    return lastValueFrom(
      this.httpClient
        .post(environment.apiAccountsBaseURL + '/auth/admin', admin, {
          headers: {
            origin: environment.baseURL,
          },
        })
        .pipe(
          map((res: AxiosResponse) => {
            if (res.status === 201) {
              this.appService.persistUser({
                uuid: res.data.uuid,
                password: res.data.password,
                username: res.data.username,
              })
              return true
            } else return false
          })
        )
        .pipe(
          catchError(() => {
            return of(false)
          })
        )
    )
  }

  async getProfiles(username: string): Promise<Profiles> {
    return lastValueFrom(
      this.httpClient
        .get<Profiles>(environment.apiAccountsBaseURL + '/profiles', {
          headers: {
            origin: environment.baseURL,
          },
          params: {
            username,
          },
        })
        .pipe(
          map((res: AxiosResponse<Profiles>) => {
            return res.data
          })
        )
        .pipe(
          catchError((err: AxiosResponse) => {
            return of([])
          })
        )
    )
  }

  async getAccount(user: AbstractUser): Promise<boolean> {
    return lastValueFrom(
      this.httpClient
        .get<boolean>(environment.apiAccountsBaseURL + '/auth/accountExists', {
          headers: {
            origin: environment.baseURL,
          },
          params: {
            uuid: user.uuid,
          },
        })
        .pipe(
          map((res: AxiosResponse<boolean>) => {
            return res.data
          })
        )
        .pipe(
          catchError((err: AxiosResponse) => {
            return of(false)
          })
        )
    )
  }

  async getUserProfile(token: string): Promise<UserProfile | boolean> {
    const user = this.appService.getPayload(token) as AbstractLoggedUser

    if (!this.appService.findUser(user.uuid)) {
      return lastValueFrom(of(false))
    }

    return lastValueFrom(
      this.httpClient
        .get<UserProfile>(environment.apiAccountsBaseURL + '/auth/accounts', {
          headers: {
            origin: environment.baseURL,
          },
          params: {
            uuid: user.uuid,
            profile_uuid: user.profile_uuid,
          },
        })
        .pipe(
          map((res: AxiosResponse<UserProfile>) => {
            return res.data
          })
        )
        .pipe(
          catchError((err: AxiosResponse) => {
            return of(undefined)
          })
        )
    )
  }

  async checkIsActive(user: AbstractUser){
    const response = await lastValueFrom(
      this.httpClient.get<boolean>(environment.apiAccountsBaseURL + '/auth/isActive', {
        headers: {
          origin: environment.baseURL,
        },
        params: {
          uuid: user.uuid
        }
      })
    )
    return response.data
  }




}
