import { ComponentType } from '@angular/cdk/portal'
import { Component } from '@angular/core'
import { WidgetWidth } from '@izylearn/webapp/widgets'
import { UserProfileComponent } from '../user-profile/user-profile.component'
import { NbCardModule } from '@nebular/theme';
import { WidgetComponent } from '../../../../widgets/src/lib/widget/widget.component';

@Component({
    selector: 'izylearn-page-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    standalone: true,
    imports: [WidgetComponent, NbCardModule],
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
