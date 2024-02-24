import { HttpClient } from '@angular/common/http'
import { Component } from '@angular/core'

@Component({
  selector: 'izylearn-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  constructor(private http: HttpClient) {
    http.get('http://localhost:7000/infos/configuration').subscribe({
      next: (r) => console.log(r),
    })
  }
  title = 'website'
}
