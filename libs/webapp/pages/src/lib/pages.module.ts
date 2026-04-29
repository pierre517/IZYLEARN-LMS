import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { RouterModule, Routes } from '@angular/router'
import { ComptesWebappModule } from '@izylearn/webapp/accounts'
import {
  AuthenticationWebappModule,
  AvailableGuard,
  ErrorUnavailableComponent,
  PagesAccountLoggedGuard,
} from '@izylearn/webapp/authentication'
import { CandidacyWebappCandidacyModule } from '@izylearn/webapp/candidacy'
import {
  ApplicationComponent,
  WebappTemplateModule,
} from '@izylearn/webapp/template'
import { WebappUserInterfaceModule } from '@izylearn/webapp/user-interface'
import { WebappWidgetsModule } from '@izylearn/webapp/widgets'
import {
  NbAccordionModule,
  NbActionsModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbContextMenuModule,
  NbFormFieldModule,
  NbIconModule,
  NbInputModule,
  NbLayoutModule,
  NbPopoverModule,
  NbSelectModule,
  NbSidebarModule,
  NbTagModule,
  NbTooltipModule,
  NbTreeGridModule,
} from '@nebular/theme'
import { AccountsComponent } from './accounts/accounts.component'
import { AdminProfilesComponent } from './admin-profiles/admin-profiles.component'
import { ConfigApplicationComponent } from './config-application/config-application.component'
import { ConfigUserinterfaceComponent } from './config-userinterface/config-userinterface.component'
import { ConnectionComponent } from './connection/connection.component'
import { CreateAccountComponent } from './create-account/create-account.component'
import { DashboardComponent } from './dashboard/dashboard.component'
import { FormationsComponent } from './formations/formations.component'
import { RegisterValidationPageComponent } from './register-validation-page/register-validation-page.component'
import { TrainingModulesComponent } from './training-modules/training-modules.component'
import { UserProfileComponent } from './user-profile/user-profile.component'
import { UserSettingsComponent } from './user-settings/user-settings.component'

const PAGES_ROUTES: Routes = [
  {
    path: '',
    component: ApplicationComponent,

    canActivate: [AvailableGuard, PagesAccountLoggedGuard],
    children: [
      { path: '', component: DashboardComponent },
      { path: 'accounts', component: AccountsComponent },
      { path: 'profiles', component: AdminProfilesComponent },
      { path: 'configuration', component: ConfigApplicationComponent },
      { path: 'formations', component: FormationsComponent },
      { path: 'modules', component: TrainingModulesComponent },
      { path: 'user-profile', component: UserProfileComponent },
      { path: 'user-settings', component: UserSettingsComponent },
    ],
  },
  {
    path: 'login',
    canActivate: [AvailableGuard],
    component: ConnectionComponent,
  },
  {
    path: 'unavailable',
    component: ErrorUnavailableComponent,
  },
  {
    path: 'register-candidacy',
    canActivate: [],
    component: RegisterValidationPageComponent,
  },
]

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(PAGES_ROUTES),
        WebappTemplateModule,
        NbActionsModule,
        NbButtonModule,
        NbCardModule,
        NbCheckboxModule,
        NbContextMenuModule,
        NbFormFieldModule,
        NbIconModule,
        NbInputModule,
        NbLayoutModule,
        NbSelectModule,
        NbSidebarModule,
        NbTagModule,
        NbTooltipModule,
        NbTreeGridModule,
        FormsModule,
        WebappWidgetsModule,
        WebappUserInterfaceModule,
        NbAccordionModule,
        NbPopoverModule,
        CandidacyWebappCandidacyModule,
        ComptesWebappModule,
        AuthenticationWebappModule,
        DashboardComponent,
        ConnectionComponent,
        AccountsComponent,
        FormationsComponent,
        ConfigApplicationComponent,
        ConfigUserinterfaceComponent,
        UserProfileComponent,
        CreateAccountComponent,
        AdminProfilesComponent,
        UserSettingsComponent,
        TrainingModulesComponent,
        RegisterValidationPageComponent,
    ],
    exports: [
        DashboardComponent,
        ConnectionComponent,
        AccountsComponent,
        FormationsComponent,
        ConfigApplicationComponent,
        ConfigUserinterfaceComponent,
        UserProfileComponent,
        RouterModule,
        RegisterValidationPageComponent,
    ],
})
export class PagesModule {}
