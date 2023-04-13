import { Component, OnInit } from '@angular/core'
import { Account, Avatar, getAvatar } from '@izylearn/shared/models'
import { AuthStateService } from '../auth-state.service'

@Component({
  selector: 'izylearn-create-admin',
  templateUrl: './create-admin.component.html',
  styleUrls: ['./create-admin.component.scss'],
})
export class CreateAdminComponent implements OnInit {
  username!: string

  email!: string

  password!: string

  confirmPassword!: string

  avatar: Avatar = getAvatar()

  constructor(private s_authState: AuthStateService) {}
  ngOnInit(): void {
    console.log('init')
  }

  createAccount() {
    const admin = {
      avatar: this.avatar,
      creation: new Date(),
      email: this.email,
      username: this.username,
      isActive: true,
      password: this.password,
      profiles: [],
      uuid: '',
    } as Account

    this.s_authState.createAccount(admin)
  }

  checkConfirm() {
    return this.password === this.confirmPassword
  }

  formControl(): boolean {
    return !(
      this.username !== undefined &&
      this.username !== '' &&
      this.password !== undefined &&
      this.password !== '' &&
      this.confirmPassword !== undefined &&
      this.confirmPassword !== '' &&
      this.checkConfirm()
    )
  }
}
