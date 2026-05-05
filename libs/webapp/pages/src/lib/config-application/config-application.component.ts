import { Component } from '@angular/core'
import { NbCardModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-page-config-application',
    templateUrl: './config-application.component.html',
    styleUrls: ['./config-application.component.scss'],
    standalone: true,
    imports: [NbCardModule],
})
export class ConfigApplicationComponent {}
