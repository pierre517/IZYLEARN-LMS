import { NgClass, NgIf } from '@angular/common'
import { Component, inject } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbButtonModule, NbCardModule, NbInputModule } from '@nebular/theme'
import { AvatarComponent } from '../../../../../../webapp/user-interface/src/lib/avatar/avatar.component'
import { RegisterValidationService } from './register-validation.service'

@Component({
    selector: 'izylearn-create-password',
    templateUrl: './create-password.component.html',
    styleUrls: ['./create-password.component.scss'],
    standalone: true,
    imports: [
        NbCardModule,
        NgIf,
        NgClass,
        NbInputModule,
        FormsModule,
        AvatarComponent,
        NbButtonModule,
    ],
})
export class CreatePasswordComponent {
  private validationService = inject(RegisterValidationService)

  password = ''
  confirm = ''
  _account = this.validationService.account

  create() {
    if (this.formControl()) {
      this.validationService.savePassword(this._account(), this.confirm)
    }
  }

  formControl() {
    if (this.isValid() && this.isSame()) {
      return true
    }
    return false
  }

  isValid(): boolean {
    const regex = new RegExp(
      '^(?=(.*[A-Z]){1})(?=(.*[a-z]){1})(?=(.*[0-9]){1})(?=(.*[@#$%^!&+=.\\-_*]){1})([a-zA-Z0-9@#$%^!&+=*.\\-_]){8,}$'
    )
    if (this.password.match(regex)) {
      return true
    }
    return false
  }

  verifMaj(): boolean {
    const regex = new RegExp('[A-Z]{1,}')
    if (this.password.match(regex)) {
      return true
    }
    return false
  }
  verifNumber(): boolean {
    const regex = new RegExp('[0-9]{1,}')
    if (this.password.match(regex)) {
      return true
    }
    return false
  }
  verifSpecial(): boolean {
    const regex = new RegExp('[@#$%^!&+=.\\-_*]{1,}')
    if (this.password.match(regex)) {
      return true
    }
    return false
  }
  verifLength(): boolean {
    const regex = new RegExp('[\\S]{8,}')
    if (this.password.match(regex)) {
      return true
    }
    return false
  }

  isSame(): boolean {
    if (this.password === this.confirm) {
      return true
    }
    return false
  }
}
