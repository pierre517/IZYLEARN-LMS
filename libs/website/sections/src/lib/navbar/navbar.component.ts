import { Component, OnInit } from '@angular/core'
import { RouterLinkActive, RouterLink } from '@angular/router';

@Component({
    selector: 'izyws-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.css'],
    standalone: true,
    imports: [RouterLinkActive, RouterLink],
})
export class NavbarComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
