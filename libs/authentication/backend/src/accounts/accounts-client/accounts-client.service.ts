import { ApiAuthConfigService } from '@izylearn/backend/api-auth'
import { PersistenceService } from '@izylearn/backend/shared'
import {
  AbstractUser,
  Account,
  Profiles,
  UserProfile,
} from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Inject, Injectable } from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { catchError, lastValueFrom, map, of } from 'rxjs'
import { environment } from '../../lib/environments/environment'

@Injectable()
export class AccountsClientService {
  constructor(
    private readonly http: HttpService,
    @Inject('USER_REPOSITORY')
    private readonly userPersistence: PersistenceService<AbstractUser>
  ) {}
  getProfiles(uuid: string): Promise<Profiles> {
    return lastValueFrom(
      this.http
        .get(ApiAuthConfigService.accountURL + `/accounts/${uuid}/profiles`)
        .pipe(
          catchError((err) => {
            return Promise.reject()
          })
        )
    )
      .then((r: AxiosResponse<Profiles>) => {
        return Promise.resolve(r.data)
      })
      .catch((r) => {
        return Promise.reject()
      })
  }

  getUserProfile(credentials: {
    accountUuid: string
    profileUuid: string
  }): Promise<UserProfile> {
    return lastValueFrom(
      this.http.get(
        ApiAuthConfigService.accountURL + `/accounts/${credentials.accountUuid}`
      )
    )
      .then((response: AxiosResponse<Account>) => {
        const user = {
          avatar: response.data.avatar,
          email: response.data.email,
          profile: response.data.profiles.find(
            (p) => p.uuid === credentials.profileUuid
          ),
          username: response.data.username,
          uuid: credentials.accountUuid,
        } as UserProfile

        return Promise.resolve(user)
      })
      .catch(() => Promise.reject())
  }

  /**
   * @deprecated normalement la création du compte admin se fait
   * via le site web en suivant un processus de compte de l'application
   * cette methode était utilisée pour le premier lancement.
   * @param admin
   * @returns
   */
  async createAdmin(admin: Account): Promise<boolean> {
    return lastValueFrom(
      this.http
        .post(environment.apiAccountURL + '/auth/admin', admin, {
          headers: {
            origin: environment.baseURL,
          },
        })
        .pipe(
          map((res: AxiosResponse) => {
            if (res.status === 201) {
              this.userPersistence.save({
                accountUuid: res.data.uuid,
                password: '',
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

  /**
   * @deprecated utilisée pour verifier le compte existe. Mais finalement
   * c'est l'api auth qui gère les utilisateurs actifs sur l'application
   * @param user
   * @returns
   */
  async getAccount(user: AbstractUser): Promise<boolean> {
    return lastValueFrom(
      this.http
        .get<boolean>(environment.apiAccountURL + '/auth/accountExists', {
          headers: {
            origin: environment.baseURL,
          },
          params: {
            uuid: user.accountUuid,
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

  /**
   * @deprecated est-il necessaire de demander les features, il semble plus cohérent
   * de les avoir déjà sur le profil courant pour tester si le scope lors de la requete est ok
   * @param profileUuid
   * @returns
   */
  async getFeatures(profileUuid: string): Promise<string[]> {
    return lastValueFrom(
      this.http
        .get(environment.apiAccountURL + '/auth/features', {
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
}
