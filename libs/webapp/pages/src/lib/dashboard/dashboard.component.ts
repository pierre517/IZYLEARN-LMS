import { ComponentType } from '@angular/cdk/portal'
import { Component } from '@angular/core'
import { WidgetWidth } from '@izylearn/webapp/widgets'
import { UserProfileComponent } from '../user-profile/user-profile.component'

@Component({
  selector: 'izylearn-page-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  dimensions = {
    FULL: WidgetWidth.FULL,
    HALF: WidgetWidth.HALF,
    ONE_THIRD: WidgetWidth.ONE_THIRD,
    TWO_THIRD: WidgetWidth.TWO_THIRD,
  }

  component: ComponentType<any> = UserProfileComponent
}
