import { HttpClient } from '@angular/common/http'
import { effect, inject, Injectable, signal } from '@angular/core'
import { Router } from '@angular/router'
import { APP_CONFIG } from '@app/config'
import { LoggedUser, Profile, UserProfile } from '@izylearn/shared/models'
import { repositoryFeature } from '@izylearn/webapp/repository'
import { Store } from '@ngrx/store'
import { concatMap } from 'rxjs'

import { v4 as uuid } from 'uuid'

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private store = inject(Store)
  private allAccounts = this.store.selectSignal(repositoryFeature.selectAccounts)
  private router = inject(Router)
  private http = inject(HttpClient)
  private appConfig = inject<any>(APP_CONFIG)
  private _loggedUser = signal<LoggedUser | undefined>(
    localStorage.getItem('logged_user')
      ? JSON.parse(localStorage.getItem('logged_user')!)
      : undefined
  )

  readonly loggedUser = this._loggedUser.asReadonly()

  private fistLaunchRandomValue!: string

  constructor() {
    effect(() => {
      const logged = this._loggedUser()
      if (logged === undefined) {
        localStorage.removeItem('logged_user')
      } else {
        localStorage.setItem('logged_user', JSON.stringify(logged))
      }
    })
  }

  public login(username: string, password: string, profile: Profile) {
    this.http
      .post<{
        uuid: string
        jwt: string
        profiles: {
          uuid: string
          designation: string
        }[]
      }>(this.appConfig.apiAuthBaseURL + '/signin', {
        username,
        password,
      })
      .pipe(
        concatMap(
          (r: {
            uuid: string
            jwt: string
            profiles: {
              uuid: string
              designation: string
            }[]
          }) => {
            return this.http.post<{
              jwt: string
              userProfile: UserProfile
            }>(this.appConfig.apiAuthBaseURL + '/login', {
              accountUuid: r.uuid,
              profileUuid: r.profiles.find((p) => p.uuid === profile.uuid)
                ?.uuid,
            })
          }
        )
      )
      .subscribe((datas) => {
        const account = this.allAccounts().find((a) => a.uuid === datas.userProfile.uuid)
        if (account) {
          this._loggedUser.set({
            avatar: account.avatar,
            email: account.email,
            profile: profile,
            username: account.username,
            uuid: account.uuid,
          })
        }
        this.router.navigateByUrl('/')
      })
  }

  public logout() {
    this._loggedUser.set(undefined)
    this.router.navigateByUrl('/login')
  }

  public generateRandomValue(): string {
    this.fistLaunchRandomValue = uuid()
    return this.fistLaunchRandomValue
  }

  public getRandomValue(): string {
    return this.fistLaunchRandomValue
  }
}
