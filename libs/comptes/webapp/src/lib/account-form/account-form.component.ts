import { Component, Input } from '@angular/core'
import { Account, createClearAccount, Profiles } from '@izylearn/shared/models'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import { NbDialogRef, NbCardModule, NbIconModule, NbTooltipModule, NbButtonModule, NbSelectModule, NbOptionModule, NbCheckboxModule, NbInputModule } from '@nebular/theme'
import { AvatarComponent } from '../../../../../webapp/user-interface/src/lib/avatar/avatar.component';
import { FormsModule } from '@angular/forms';
import { NgClass, NgFor } from '@angular/common';

@Component({
    selector: 'izylearn-account-form',
    templateUrl: './account-form.component.html',
    styleUrls: ['./account-form.component.scss'],
    standalone: true,
    imports: [
        NbCardModule,
        NgClass,
        NbIconModule,
        NbTooltipModule,
        NbButtonModule,
        NbSelectModule,
        FormsModule,
        NgFor,
        NbOptionModule,
        NbCheckboxModule,
        AvatarComponent,
        NbInputModule,
    ],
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
      this.account.profiles.length > 0
    )
  }

  addAccount(next: boolean) {
    this.account.creation = new Date()
    this.s_repo.upsertAccount(this.account)
    this.clear()
    if (!next) this.dialog.close()
  }
}
