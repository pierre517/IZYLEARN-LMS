import { HttpClient } from '@angular/common/http'
import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'izylearn-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    standalone: true,
    imports: [RouterOutlet],
})
export class AppComponent {
  constructor(private http: HttpClient) {
    http.get('http://localhost:7000/infos/configuration').subscribe({
      next: (r) => console.log(r),
    })
  }
  title = 'website'
}
