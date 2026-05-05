import { CommonModule } from '@angular/common'
import { HttpClientModule } from '@angular/common/http'
import { NgModule } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
  NbButtonModule,
  NbCardModule,
  NbDialogModule,
  NbInputModule,
  NbListModule,
  NbSelectModule,
  NbSpinnerModule,
} from '@nebular/theme'
import { ErrorUnavailableComponent } from './error-unavailable/error-unavailable.component'
import { LoginComponent } from './login/login.component'

@NgModule({
    imports: [
        CommonModule,
        NbButtonModule,
        NbCardModule,
        NbInputModule,
        NbListModule,
        NbSelectModule,
        NbSpinnerModule,
        NbDialogModule.forChild({
            autoFocus: true,
            hasBackdrop: true,
        }),
        FormsModule,
        HttpClientModule,
        LoginComponent, ErrorUnavailableComponent,
    ],
    exports: [LoginComponent, ErrorUnavailableComponent],
})
export class AuthenticationWebappModule {}
