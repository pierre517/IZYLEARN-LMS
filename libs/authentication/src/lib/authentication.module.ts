import { CommonModule } from '@angular/common'
import { HttpClientModule } from '@angular/common/http'
import { NgModule } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { UserInterfaceModule } from '@izylearn/UI'
import {
  NbButtonModule,
  NbCardModule,
  NbInputModule,
  NbListModule,
  NbSelectModule,
} from '@nebular/theme'
import { CreateAdminComponent } from './create-admin/create-admin.component'
import { LoginComponent } from './login/login.component'
@NgModule({
  imports: [
    CommonModule,
    NbButtonModule,
    NbCardModule,
    NbInputModule,
    NbListModule,
    NbSelectModule,
    FormsModule,
    HttpClientModule,
    UserInterfaceModule,
  ],
  declarations: [LoginComponent, CreateAdminComponent],
  exports: [LoginComponent, CreateAdminComponent],
})
export class AuthenticationModule {}
