import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import {
  NbButtonModule,
  NbCardModule,
  NbContextMenuModule,
  NbIconModule,
  NbMenuModule,
  NbTooltipModule,
} from '@nebular/theme'
import { WidgetComponent } from './widget/widget.component'

@NgModule({
    imports: [
        CommonModule,
        NbButtonModule,
        NbCardModule,
        NbContextMenuModule,
        NbIconModule,
        NbMenuModule,
        NbTooltipModule,
        WidgetComponent,
    ],
    exports: [WidgetComponent],
})
export class WebappWidgetsModule {}
