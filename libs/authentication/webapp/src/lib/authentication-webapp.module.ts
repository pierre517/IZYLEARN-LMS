import { CommonModule } from '@angular/common'
import { HttpClientModule } from '@angular/common/http'
import { NgModule } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
  NbButtonModule,
  NbCardModule,
  NbInputModule,
  NbListModule,
  NbSelectModule,
} from '@nebular/theme'
import { LoginComponent } from './login/login.component'
import { ErrorUnavailableComponent } from './error-unavailable/error-unavailable.component'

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
  ],
  declarations: [LoginComponent, ErrorUnavailableComponent],
  exports: [LoginComponent, ErrorUnavailableComponent],
})
export class AuthenticationWebappModule {}
