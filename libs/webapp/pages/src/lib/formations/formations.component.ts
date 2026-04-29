import { Component } from '@angular/core'
import { NbCardModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-page-formations',
    templateUrl: './formations.component.html',
    styleUrls: ['./formations.component.scss'],
    standalone: true,
    imports: [NbCardModule],
})
export class FormationsComponent {}
