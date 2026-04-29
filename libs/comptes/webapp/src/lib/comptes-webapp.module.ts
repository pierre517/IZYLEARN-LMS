import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { WebappUserInterfaceModule } from '@izylearn/webapp/user-interface'
import {
  NbActionsModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbSelectModule,
  NbTagModule,
  NbTooltipModule,
} from '@nebular/theme'
import { AccountDetailComponent } from './account-detail/account-detail.component'
import { AccountFormComponent } from './account-form/account-form.component'
import { AccountListComponent } from './account-list/account-list.component'
import { PageAccountsComponent } from './page-accounts/page-accounts.component'
import { ProfileFormComponent } from './profile-form/profile-form.component'

@NgModule({
    imports: [
        CommonModule,
        NbButtonModule,
        NbActionsModule,
        NbFormFieldModule,
        NbContextMenuModule,
        NbTagModule,
        NbCardModule,
        NbCheckboxModule,
        NbIconModule,
        NbInputModule,
        NbSelectModule,
        NbTooltipModule,
        WebappUserInterfaceModule,
        FormsModule,
        AccountFormComponent,
        ProfileFormComponent,
        AccountListComponent,
        AccountDetailComponent,
        PageAccountsComponent,
    ],
    exports: [
        AccountFormComponent,
        ProfileFormComponent,
        AccountListComponent,
        AccountDetailComponent,
        PageAccountsComponent,
    ],
})
export class ComptesWebappModule {}
