import { Component } from '@angular/core'
import { createClearAccount } from '@izylearn/shared/models'
import { RegisterValidationService } from './register-validation.service'

@Component({
  selector: 'izylearn-create-password',
  templateUrl: './create-password.component.html',
  styleUrls: ['./create-password.component.scss'],
})
export class CreatePasswordComponent {
  constructor(private validationService: RegisterValidationService) {}

  password = ''
  confirm = ''
  _account = createClearAccount()
  _account$ = this.validationService.account$.subscribe({
    next: (account) => {
      this._account = account
    },
  })

  create() {
    if (this.formControl()) {
      this.validationService.savePassword(this._account, this.confirm)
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
