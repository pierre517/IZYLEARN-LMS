import { Component, OnInit } from '@angular/core'
import { NbCardModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-user-settings',
    templateUrl: './user-settings.component.html',
    styleUrls: ['./user-settings.component.scss'],
    standalone: true,
    imports: [NbCardModule],
})
export class UserSettingsComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
