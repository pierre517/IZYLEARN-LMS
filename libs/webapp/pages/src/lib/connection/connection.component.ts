import { Component } from '@angular/core'
import { LoginComponent } from '../../../../../authentication/webapp/src/lib/login/login.component';
import { NbLayoutModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-page-connection',
    templateUrl: './connection.component.html',
    styleUrls: ['./connection.component.scss'],
    standalone: true,
    imports: [NbLayoutModule, LoginComponent],
})
export class ConnectionComponent {}
