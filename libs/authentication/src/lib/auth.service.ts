import { Injectable } from '@angular/core'
import { Router } from '@angular/router'
import { LoggedUser, Profile } from '@izylearn/shared/models'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import { BehaviorSubject, Observable } from 'rxjs'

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

  constructor(private s_repo: IzyRepositoryService, private router: Router) {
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
    this.s_repo.accounts$
      .subscribe((accounts) => {
        accounts.map((account) => {
          if (account.username === username && account.password === password)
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
