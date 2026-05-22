import { NgClass } from '@angular/common'
import { Component, computed, inject } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbButtonModule, NbCardModule, NbInputModule, NbListModule } from '@nebular/theme'
import { AuthStateService } from '../auth-state.service'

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
    ],
})
export class LoginComponent {

  private s_authState = inject(AuthStateService)
  username!: string

  password!: string

  message = computed(() =>
    this.s_authState.errorMessage() !== ''
      ? 'identifiants incorrects, veuillez recommencer...'
      : 'Veuillez vous connecter...'
  )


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
