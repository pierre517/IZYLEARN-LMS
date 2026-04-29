import { Component } from '@angular/core'
import { map } from 'rxjs'
import { AuthStateService } from '../auth-state.service'
import { NgClass, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NbCardModule, NbInputModule, NbButtonModule, NbListModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: true,
    imports: [
        NbCardModule,
        NbInputModule,
        FormsModule,
        NgClass,
        NbButtonModule,
        NbListModule,
        AsyncPipe,
    ],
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
