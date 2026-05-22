import { NgClass, NgFor } from '@angular/common'
import { Component, inject, Input, Signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Account, createClearAccount, Profiles } from '@izylearn/shared/models'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import { NbButtonModule, NbCardModule, NbCheckboxModule, NbDialogRef, NbIconModule, NbInputModule, NbOptionModule, NbSelectModule, NbTooltipModule } from '@nebular/theme'
import { AvatarComponent } from '../../../../../webapp/user-interface/src/lib/avatar/avatar.component'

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
  protected dialog = inject<NbDialogRef<any>>(NbDialogRef)
  private s_repo = inject(IzyRepositoryService)
  @Input() account: Account = createClearAccount()
  profiles: Signal<Profiles> = this.s_repo.profiles
  isReviewer = true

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
