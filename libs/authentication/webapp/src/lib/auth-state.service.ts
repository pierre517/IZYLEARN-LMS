import { HttpClient } from '@angular/common/http'
import { Inject, Injectable } from '@angular/core'
import { Router } from '@angular/router'
import { APP_CONFIG } from '@app/config'
import { getAvatar, LoggedUser } from '@izylearn/shared/models'
import { LoadingComponent } from '@izylearn/webapp/user-interface'
import { NbDialogService } from '@nebular/theme'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class AuthStateService {
  private AUTH_SERVICE = this.appConfig.apiAuthBaseURL

  private _errorMessage = new BehaviorSubject<string>('')

  public get errorMessage$(): Observable<string> {
    return this._errorMessage.asObservable()
  }

  constructor(
    @Inject(APP_CONFIG) private appConfig: any,
    private http: HttpClient,
    private router: Router,
    private dialog: NbDialogService
  ) {}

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

  login(username: string, password: string) {
    this.dialog.open(LoadingComponent)
    this.http
      .post(this.AUTH_SERVICE + '/login', { username, password })
      .subscribe({
        next: (r: any) => {
          localStorage.setItem('jwt', r.jwt)
          localStorage.setItem('logged_user', JSON.stringify(r.userProfile))
          this.router.navigateByUrl('/')
        },
        error: (err) => {
          this._errorMessage.next(err.error)
          this.router.navigateByUrl('/login')
        },
      })
  }

  logout() {
    this.dialog.open(LoadingComponent)
    this.http
      .post(this.AUTH_SERVICE + '/logout', {
        uuid: this.getLoggedUser().uuid,
      })
      .subscribe({
        next: (r) => {
          localStorage.removeItem('jwt')
          localStorage.removeItem('logged_user')

          this.router.navigateByUrl('/login')
        },
        error: (err) => {
          this.router.navigateByUrl('/')
        },
      })
  }
}
