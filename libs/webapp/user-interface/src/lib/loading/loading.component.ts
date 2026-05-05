import { Component } from '@angular/core'
import { NbSpinnerModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-loading',
    templateUrl: './loading.component.html',
    styleUrls: ['./loading.component.scss'],
    standalone: true,
    imports: [NbSpinnerModule],
})
export class LoadingComponent {
  loading = true
}
