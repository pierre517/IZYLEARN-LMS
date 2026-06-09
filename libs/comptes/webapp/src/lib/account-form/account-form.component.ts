import { NgClass, NgFor } from '@angular/common'
import { Component, inject, Input } from '@angular/core' // ← Signal supprimé
import { FormsModule } from '@angular/forms'
import { Account, createClearAccount } from '@izylearn/shared/models'
import { repositoryActions, repositoryFeature } from '@izylearn/webapp/repository' // ← IzyRepositoryService remplacé
import { NbButtonModule, NbCardModule, NbCheckboxModule, NbDialogRef, NbIconModule, NbInputModule, NbOptionModule, NbSelectModule, NbTooltipModule } from '@nebular/theme'
import { Store } from '@ngrx/store' // ← nouveau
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
  private store = inject(Store)                                     // ← s_repo remplacé
  @Input() account: Account = createClearAccount()
  profiles = this.store.selectSignal(repositoryFeature.selectProfiles)  // ← type inféré, Signal<> supprimé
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
    this.store.dispatch(repositoryActions.upsertAccount({ account: this.account }))  // ← dispatch remplace upsertAccount
    this.clear()
    if (!next) this.dialog.close()
  }
}