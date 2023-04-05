import { HttpClient, HttpErrorResponse } from '@angular/common/http'
import { Inject, Injectable } from '@angular/core'
import { Router } from '@angular/router'
import { APP_CONFIG } from '@app/config'
import {
  Account,
  getAvatar,
  LoggedUser,
  Profile,
  Profiles,
} from '@izylearn/models'
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class AuthStateService {
  private AUTH_SERVICE = this.appConfig.apiAuthBaseURL

  constructor(
    @Inject(APP_CONFIG) private appConfig: any,
    private http: HttpClient,
    private router: Router
  ) {
    http.get(this.AUTH_SERVICE + 'check').subscribe({
      next: (result) => {
        console.log('ok')
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 428) {
          this.router.navigateByUrl('/create-admin')
        } else {
          this.router.navigateByUrl('/login')
        }
      },
    })
  }

  getLoggedUser(): LoggedUser {
    const data = localStorage.getItem('logged_user') || undefined
    return data
      ? JSON.parse(data)
      : {
          uuid: '',
          avatar: getAvatar(),
          email: '',
          profile: {
            color: 'red',
            designation: '',
            features: [],
            uuid: '',
          },
          username: '',
        }
  }

  createAccount(account: Account) {
    this.http.post(this.AUTH_SERVICE + 'firstLaunch', account).subscribe({
      next: (res: any) => {
        this.router.navigateByUrl(res.redirect)
      },
      error: (err) => {
        console.log(err)
      },
    })
  }

  getprofiles(username: string): Observable<Profiles> {
    return this.http.get<Profiles>(
      this.appConfig.apiAccountsBaseURL + 'login-selector',
      {
        params: {
          username,
        },
      }
    )
  }

  login(username: string, password: string, profile?: Profile) {
    this.http
      .post(
        this.AUTH_SERVICE + 'login',
        { username, password },
        {
          params: {
            profile: profile?.uuid || '',
          },
        }
      )
      .subscribe({
        next: (result: any) => {
          if (result.token) localStorage.setItem('jwt', result.token)
          this.http
            .get(this.appConfig.apiAuthBaseURL + 'user-profile')
            .subscribe((result) => {
              localStorage.setItem('logged_user', JSON.stringify(result))
              this.router.navigateByUrl('/')
            })

          // if (isLoggedUser(result)) {
          //   localStorage.setItem('logged_user', JSON.stringify(result))
          //   if (result.jwt) localStorage.setItem('jwt', result.jwt)
          // }
          // this.router.navigateByUrl('/')
        },
        error: (err) => {
          console.log(err)
        },
      })
  }

  logout() {
    localStorage.removeItem('jwt')
    localStorage.removeItem('logged_user')
    this.router.navigateByUrl('/login')
  }
}
