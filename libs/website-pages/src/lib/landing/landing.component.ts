import { Component, OnInit } from '@angular/core'

@Component({
  selector: 'izylearn-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
})
export class LandingComponent implements OnInit {
  date = new Date().getFullYear()

  constructor() {}

  ngOnInit(): void {}
}
