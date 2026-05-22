import { Component, inject } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RegisterValidationService } from '@izylearn/webapp/candidacy'
import { NbLayoutModule } from '@nebular/theme'
import { CreatePasswordComponent } from '../../../../../candidacy/webapp/candidacy/src/lib/create-password/create-password.component'

@Component({
    selector: 'izylearn-register-validation-page',
    templateUrl: './register-validation-page.component.html',
    styleUrls: ['./register-validation-page.component.scss'],
    standalone: true,
    imports: [NbLayoutModule, CreatePasswordComponent],
})
export class RegisterValidationPageComponent {
  private router = inject(ActivatedRoute)
  private validationService = inject(RegisterValidationService)
  constructor() {
    localStorage.clear()
    const param = this.router.snapshot.queryParams
    this.validationService.checkToken(param['token'])
  }
}
