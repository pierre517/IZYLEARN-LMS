import { CommonModule } from '@angular/common'
import { HttpClientModule } from '@angular/common/http'
import { NgModule } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { WebappUserInterfaceModule } from '@izylearn/webapp/user-interface'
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
    WebappUserInterfaceModule,
  ],
  declarations: [LoginComponent, CreateAdminComponent],
  exports: [LoginComponent, CreateAdminComponent],
})
export class AuthenticationModule {}
