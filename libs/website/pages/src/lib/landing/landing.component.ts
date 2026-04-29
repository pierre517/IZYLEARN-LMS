import { Component, OnInit } from '@angular/core'
import { AbstractFeaturesComponent } from '../../../../sections/src/lib/abstract-features/abstract-features.component';
import { StatsComponent } from '../../../../sections/src/lib/stats/stats.component';
import { NavbarComponent } from '../../../../sections/src/lib/navbar/navbar.component';

@Component({
    selector: 'izylearn-landing',
    templateUrl: './landing.component.html',
    styleUrls: ['./landing.component.scss'],
    standalone: true,
    imports: [
        NavbarComponent,
        StatsComponent,
        AbstractFeaturesComponent,
    ],
})
export class LandingComponent implements OnInit {
  date = new Date().getFullYear()

  constructor() {}

  ngOnInit(): void {}
}
