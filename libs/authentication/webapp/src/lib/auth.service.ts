import { HttpClient } from '@angular/common/http'
import { Inject, Injectable } from '@angular/core'
import { Router } from '@angular/router'
import { APP_CONFIG } from '@app/config'
import { LoggedUser, Profile, UserProfile } from '@izylearn/shared/models'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import { BehaviorSubject, concatMap, Observable } from 'rxjs'

import { v4 as uuid } from 'uuid'

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _loggedUser$: BehaviorSubject<LoggedUser | undefined>

  public get loggedUser$(): Observable<LoggedUser | undefined> {
    return this._loggedUser$
  }

  public get loggedUser(): LoggedUser | undefined {
    return this._loggedUser$.getValue()
  }

  private fistLaunchRandomValue!: string

  constructor(
    private s_repo: IzyRepositoryService,
    private router: Router,
    private http: HttpClient,
    @Inject(APP_CONFIG) private appConfig: any
  ) {
    const logged = localStorage.getItem('logged_user')
    if (logged !== null && logged !== '') {
      this._loggedUser$ = new BehaviorSubject<LoggedUser | undefined>(
        JSON.parse(logged)
      )
    } else
      this._loggedUser$ = new BehaviorSubject<LoggedUser | undefined>(undefined)
    this._loggedUser$.subscribe((logged) => {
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
        this.s_repo.accounts$
          .subscribe((accounts) => {
            accounts.map((account) => {
              if (account.uuid === datas.userProfile.uuid)
                this._loggedUser$.next({
                  avatar: account.avatar,
                  email: account.email,
                  profile: profile,
                  username: account.username,
                  uuid: account.uuid,
                })
            })
            this.router.navigateByUrl('/')
          })
          .unsubscribe()
      })
  }

  public logout() {
    this._loggedUser$.next(undefined)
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
