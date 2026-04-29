import { Component } from '@angular/core'
import { PageAccountsComponent } from '../../../../../comptes/webapp/src/lib/page-accounts/page-accounts.component';

@Component({
    selector: 'izylearn-page-accounts',
    templateUrl: './accounts.component.html',
    styleUrls: ['./accounts.component.scss'],
    standalone: true,
    imports: [PageAccountsComponent],
})
export class AccountsComponent {}
