import { Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RegisterValidationService } from '@izylearn/webapp/candidacy'
import { CreatePasswordComponent } from '../../../../../candidacy/webapp/candidacy/src/lib/create-password/create-password.component';
import { NbLayoutModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-register-validation-page',
    templateUrl: './register-validation-page.component.html',
    styleUrls: ['./register-validation-page.component.scss'],
    standalone: true,
    imports: [NbLayoutModule, CreatePasswordComponent],
})
export class RegisterValidationPageComponent {
  constructor(private router: ActivatedRoute, validationService: RegisterValidationService) {
    localStorage.clear()
    const param = router.snapshot.queryParams
    validationService.checkToken(param['token'])
  }

}
