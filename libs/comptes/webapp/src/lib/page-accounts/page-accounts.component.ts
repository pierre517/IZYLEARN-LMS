import { Component } from '@angular/core'
import {
  Account,
  Accounts,
  createClearAccount,
  Profiles,
} from '@izylearn/shared/models'
import { AuthService } from '@izylearn/webapp/authentication'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import { NbMenuItem, NbPosition, NbCardModule, NbFormFieldModule, NbInputModule, NbIconModule, NbActionsModule, NbButtonModule, NbTooltipModule, NbContextMenuModule, NbCheckboxModule, NbTagModule, NbSelectModule, NbOptionModule } from '@nebular/theme'
import { map } from 'rxjs'
import { AvatarComponent } from '../../../../../webapp/user-interface/src/lib/avatar/avatar.component';
import { FormsModule } from '@angular/forms';
import { NgClass, NgFor, NgStyle, NgIf, AsyncPipe } from '@angular/common';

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
        AsyncPipe,
    ],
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

    this.affectedProfiles = this.profiles.filter((profile) =>
      this.selectedAccount.profiles.find((p) => p.uuid === profile.uuid)
    )
  }

  save() {
    this.selectedAccount.profiles = this.affectedProfiles
    this.s_repo.upsertAccount(this.selectedAccount)
  }
}
