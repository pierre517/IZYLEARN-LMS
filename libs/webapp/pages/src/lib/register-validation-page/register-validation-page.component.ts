import { Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RegisterValidationService } from '@izylearn/candidacy/webapp/candidacy'

@Component({
  selector: 'izylearn-register-validation-page',
  templateUrl: './register-validation-page.component.html',
  styleUrls: ['./register-validation-page.component.scss'],
})
export class RegisterValidationPageComponent {
  constructor(private router: ActivatedRoute, validationService: RegisterValidationService) {
    localStorage.clear()
    const param = router.snapshot.queryParams
    validationService.checkToken(param['token'])
  }

}
