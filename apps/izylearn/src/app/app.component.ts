import { HttpClient } from '@angular/common/http'
import { Component } from '@angular/core'
import { AuthStateService } from '@izylearn/authentication'
import * as moment from 'moment'

@Component({
  selector: 'izylearn-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  constructor(private auth: AuthStateService, private http: HttpClient) {
    moment.locale('fr')
  }
}
