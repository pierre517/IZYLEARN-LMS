import { Component } from '@angular/core'
import * as moment from 'moment'
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'izylearn-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    standalone: true,
    imports: [RouterOutlet],
})
export class AppComponent {
  constructor() {
    moment.locale('fr')
  }
}
