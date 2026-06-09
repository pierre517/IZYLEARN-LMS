import { NgClass, NgFor, NgIf, NgStyle } from '@angular/common'
import { Component, computed, inject } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
  Account,
  Accounts,
  createClearAccount,
  Profiles,
} from '@izylearn/shared/models'
import { authFeature } from '@izylearn/webapp/authentication'
import { repositoryActions, repositoryFeature } from '@izylearn/webapp/repository'
import { NbActionsModule, NbButtonModule, NbCardModule, NbCheckboxModule, NbContextMenuModule, NbFormFieldModule, NbIconModule, NbInputModule, NbMenuItem, NbOptionModule, NbPosition, NbSelectModule, NbTagModule, NbTooltipModule } from '@nebular/theme'
import { Store } from '@ngrx/store'
import { AvatarComponent } from '../../../../../webapp/user-interface/src/lib/avatar/avatar.component'

@Component({
    selector: 'izylearn-accounts',
    templateUrl: './page-accounts.component.html',
    styleUrls: ['./page-accounts.component.scss'],
    standalone: true,
    imports: [
        NbCardModule,
        NgClass,
        NbFormFieldModule,
        NbInputModule,
        FormsModule,
        NbIconModule,
        NbActionsModule,
        NbButtonModule,
        NbTooltipModule,
        NbContextMenuModule,
        NbCheckboxModule,
        NgFor,
        NbTagModule,
        NgStyle,
        NgIf,
        AvatarComponent,
        NbSelectModule,
        NbOptionModule,

    ],
})
export class PageAccountsComponent {


  private store = inject(Store)
  private loggedUser = this.store.selectSignal(authFeature.selectLoggedUser)
  // selectSignal() retourne un Signal<T> — utilisable directement dans computed()
  private allAccounts = this.store.selectSignal(repositoryFeature.selectAccounts)
  readonly accounts = computed(() =>
    this.allAccounts().filter((a) => a.uuid !== this.loggedUser()?.uuid))
  selectedAccounts: Accounts = []
  selectedAccount: Account = createClearAccount()

  profiles = this.store.selectSignal(repositoryFeature.selectProfiles)
  affectedProfiles: Profiles = []
  textSearch = ''
  processing: NbMenuItem[] = [
    {
      title: 'Ajuster les profils',
    },
    {
      title: 'Affecter à une session',
    },
    {
      title: 'Affecter à des modules',
    },
  ]
  processingPlacements: NbPosition = NbPosition.BOTTOM_START

  columns = ['username', 'email', 'isActive']

  cellpadding = 'pb-2'

  select(account: Account) {
    const index = this.selectedAccounts.findIndex(
      (a) => a.uuid === account.uuid
    )
    if (index === -1) this.selectedAccounts.push(account)
    else this.selectedAccounts.splice(index, 1)
  }
  filter(text: string) {
    console.log()
  }
  removeAccounts() {
    this.store.dispatch(repositoryActions.removeAccounts({ accounts: this.selectedAccounts }))
  }

  accountDetail(event: Event, account: Account) {
    if (
      !(
        (event.target as HTMLInputElement).classList.contains(
          'custom-checkbox'
        ) || (event.target as HTMLInputElement).tagName === 'svg'
      )
    ) {
      this.selectedAccount =
        account.uuid === this.selectedAccount.uuid
          ? createClearAccount()
          : account
    }

    this.affectedProfiles = this.profiles().filter((profile) =>
      this.selectedAccount.profiles.find((p) => p.uuid === profile.uuid)
    )
  }

  save() {
    this.selectedAccount.profiles = this.affectedProfiles
    this.store.dispatch(repositoryActions.upsertAccount({ account: this.selectedAccount }))
  }
}
