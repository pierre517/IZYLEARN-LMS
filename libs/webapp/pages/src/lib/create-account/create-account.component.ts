import { Component, OnInit } from '@angular/core'
import { NbLayoutModule } from '@nebular/theme';

@Component({
    selector: 'izylearn-create-account',
    templateUrl: './create-account.component.html',
    styleUrls: ['./create-account.component.scss'],
    standalone: true,
    imports: [NbLayoutModule],
})
export class CreateAccountComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
