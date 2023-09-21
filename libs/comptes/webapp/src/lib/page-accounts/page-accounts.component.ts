import { Component } from '@angular/core'
import { AuthService } from '@izylearn/authentication'
import {
  Account,
  Accounts,
  createClearAccount,
  Profiles,
} from '@izylearn/shared/models'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import { NbMenuItem, NbPosition } from '@nebular/theme'
import { map } from 'rxjs'

@Component({
  selector: 'izylearn-accounts',
  templateUrl: './page-accounts.component.html',
  styleUrls: ['./page-accounts.component.scss'],
})
export class PageAccountsComponent {
  readonly accounts$ = this.s_repo.accounts$.pipe(
    map((accounts) =>
      accounts.filter((a) => a.uuid !== this.s_auth.loggedUser?.uuid)
    )
  )
  selectedAccounts: Accounts = []
  selectedAccount: Account = createClearAccount()
  profiles: Profiles = []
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

  constructor(
    private s_auth: AuthService,
    private s_repo: IzyRepositoryService
  ) {
    s_repo.profiles$.subscribe((profiles) => (this.profiles = profiles))
  }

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
    this.s_repo.removeAccounts(this.selectedAccounts)
  }

  accountDetail(event: Event, account: Account) {
    console.log(account, this.profiles)

    if (
      !(
        (event.target as HTMLInputElement).classList.contains(
          'custom-checkbox'
        ) || (event.target as HTMLInputElement).tagName === 'svg'
      )
    ) {
      console.log('ok')

      this.selectedAccount =
        account.uuid === this.selectedAccount.uuid
          ? createClearAccount()
          : account
      console.log(this.selectedAccount)
    }

    this.affectedProfiles = this.profiles.filter((profile) =>
      this.selectedAccount.profiles.find((p) => p.uuid === profile.uuid)
    )
  }

  save() {
    this.selectedAccount.profiles = this.affectedProfiles
    this.s_repo.upsertAccount(this.selectedAccount)
  }
}
