import { CommonModule } from '@angular/common'
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'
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

@NgModule({ exports: [LoginComponent, ErrorUnavailableComponent], imports: [CommonModule,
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
        LoginComponent, ErrorUnavailableComponent], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class AuthenticationWebappModule {}
