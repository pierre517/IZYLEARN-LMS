import { Component, Input } from '@angular/core'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import {
  Account,
  DefaultProfile,
  Profile,
  Profiles,
  createClearAccount,
  getProfile,
} from '@izylearn/shared/models'
import { NbDialogRef } from '@nebular/theme'

@Component({
  selector: 'izylearn-account-form',
  templateUrl: './account-form.component.html',
  styleUrls: ['./account-form.component.scss'],
})
export class AccountFormComponent {
  @Input() account: Account = createClearAccount()

  profiles: Profiles = []

  isReviewer = true

  constructor(
    protected dialog: NbDialogRef<any>,
    private s_repo: IzyRepositoryService
  ) {
    s_repo.profiles$
      .subscribe((profiles) => (this.profiles = profiles))
      .unsubscribe()
  }

  updateForm(profile: any) {
    console.log('')
  }

  clear() {
    this.account = createClearAccount()
  }

  isFormValid(): boolean {
    return (
      this.account.email !== '' &&
      this.account.username !== '' &&
      this.account.password !== '' &&
      this.account.profiles.length > 0
    )
  }

  getReviewProfile(): Profile {
    return getProfile(DefaultProfile.REVIEWER)
  }

  addAccount(next: boolean) {
    this.account.creation = new Date()
    if (this.isReviewer)
      this.account.profiles.push(getProfile(DefaultProfile.REVIEWER))
    this.s_repo.upsertAccount(this.account)
    this.clear()
    if (!next) this.dialog.close()
  }
}
