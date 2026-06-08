import { NgClass } from '@angular/common'
import { Component, computed, inject } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbButtonModule, NbCardModule, NbInputModule, NbListModule } from '@nebular/theme'
import { Store } from '@ngrx/store'
import { authActions } from '../store/auth.actions'
import { authFeature } from '../store/auth.reducer'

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
  private store = inject(Store)
  username!: string
  password!: string
  private errorMessage = this.store.selectSignal(authFeature.selectErrorMessage)
  message = computed(() =>
    this.errorMessage() !== ''
      ? 'identifiants incorrects, veuillez recommencer...'
      : 'Veuillez vous connecter...'
  )

  connect(username: string, password: string) {
    this.store.dispatch(authActions.login({ username, password }))
  }

  formControl(): boolean {
    return !(
      this.username !== undefined && this.username !== '' &&
      this.password !== undefined && this.password !== ''
    )
  }
}