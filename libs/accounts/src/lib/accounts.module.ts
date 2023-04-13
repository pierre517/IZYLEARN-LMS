import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { WebappUserInterfaceModule } from '@izylearn/webapp/user-interface'
import {
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbIconModule,
  NbInputModule,
  NbSelectModule,
  NbTooltipModule,
} from '@nebular/theme'
import { AccountFormComponent } from './account-form/account-form.component'
import { ProfileFormComponent } from './profile-form/profile-form.component'
@NgModule({
  imports: [
    CommonModule,
    NbButtonModule,
    NbCardModule,
    NbCheckboxModule,
    NbIconModule,
    NbInputModule,
    NbSelectModule,
    NbTooltipModule,
    WebappUserInterfaceModule,
    FormsModule,
  ],
  declarations: [AccountFormComponent, ProfileFormComponent],
  exports: [AccountFormComponent, ProfileFormComponent],
})
export class AccountsModule {}
