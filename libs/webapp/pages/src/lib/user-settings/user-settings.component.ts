import { Component, OnInit } from '@angular/core'
import { NbCardModule } from '@nebular/theme'

@Component({
    selector: 'izylearn-user-settings',
    templateUrl: './user-settings.component.html',
    styleUrls: ['./user-settings.component.scss'],
    imports: [NbCardModule]
})
export class UserSettingsComponent implements OnInit {

  ngOnInit(): void {}
}
