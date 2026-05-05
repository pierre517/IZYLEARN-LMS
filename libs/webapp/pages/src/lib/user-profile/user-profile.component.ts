import { Component } from '@angular/core'
import { NbCardModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-page-user-profile',
    templateUrl: './user-profile.component.html',
    styleUrls: ['./user-profile.component.scss'],
    standalone: true,
    imports: [NbCardModule],
})
export class UserProfileComponent {}
