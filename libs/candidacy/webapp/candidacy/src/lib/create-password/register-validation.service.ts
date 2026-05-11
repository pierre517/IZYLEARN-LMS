import { HttpClient, HttpResponse } from '@angular/common/http'
import { Inject, Injectable, signal } from '@angular/core'
import { Router } from '@angular/router'
import { APP_CONFIG } from '@app/config'
import {
  AbstractUser,
  Account,
  createClearAccount,
} from '@izylearn/shared/models'
import { BackendMessage } from '@izylearn/webapp/notifications'
import { combineLatest } from 'rxjs'
@Injectable({
  providedIn: 'root',
})
export class RegisterValidationService {
  private apiAuthPath = this.appConfig.apiAuthBaseURL
  private apiAccountPath = this.appConfig.apiAccountsBaseURL
  private token = ''
  private _account = signal<Account>(createClearAccount())
  readonly account = this._account.asReadonly()

  constructor(
    private http: HttpClient,
    private route: Router,
    @Inject(APP_CONFIG) private appConfig: any
  ) {}

  checkToken(token: string): void {
    this.http
      .post<BackendMessage>(this.apiAuthPath + '/validationMail', { token })
      .subscribe((backendMessage) => {
        this.token = token
        this.getAccount(backendMessage.payload)
      })
  }

  getAccount(uuid: string): void {
    this.http
      .get<Account>(this.apiAccountPath + '/accounts/' + uuid, {
        headers: { Authorization: 'Bearer ' + this.token },
      })
      .subscribe((account) => {
        this._account.set(account)
        this.checkFirstTime(account)
      })
  }

  /**
   * envoyer le mot de passe à l'API auth
   * @param account
   */
  savePassword(account: Account, password: string) {
    const user = {
      accountUuid: account.uuid,
      username: account.username,
      password,
    } as AbstractUser
    const pass = this.http.post<any>(
      this.apiAuthPath + '/create-password',
      user,
      {
        headers: { Authorization: 'Bearer ' + this.token },
        observe: 'response',
      }
    )
    const avatar = this.http.post<any>(
      this.apiAccountPath + '/accounts',
      account,
      {
        headers: { Authorization: 'Bearer ' + this.token },
        observe: 'response',
      }
    )

    combineLatest([pass, avatar]).subscribe((response: HttpResponse<any>[]) => {
      if (response[0].ok && response[1].ok) this.route.navigate(['/login'])
    })
  }

  private checkFirstTime(account: Account) {
    this.route.navigate(['/login'])
  }
}
