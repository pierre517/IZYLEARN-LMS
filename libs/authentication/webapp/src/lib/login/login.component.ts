import { Component } from '@angular/core'
import { map } from 'rxjs'
import { AuthStateService } from '../auth-state.service'

@Component({
  selector: 'izylearn-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  username!: string

  password!: string

  message$ = this.s_authState.errorMessage$.pipe(
    map((m: string) =>
      m !== ''
        ? 'identifiants incorrects, veuillez recommencer...'
        : 'Veuillez vous connecter...'
    )
  )

  constructor(private s_authState: AuthStateService) {}

  connect(username: string, password: string) {
    this.s_authState.login(username, password)
  }

  formControl(): boolean {
    return !(
      this.username !== undefined &&
      this.username !== '' &&
      this.password !== undefined &&
      this.password !== ''
    )
  }
}
