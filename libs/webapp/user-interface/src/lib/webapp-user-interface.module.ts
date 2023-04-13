import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { SharedModule } from '@izylearn/shared'
import { NbTooltipModule } from '@nebular/theme'
import { AvatarComponent } from './avatar/avatar.component'
import { DateFormatFRPipe } from './date-format-fr.pipe'

@NgModule({
  imports: [CommonModule, SharedModule, NbTooltipModule],
  declarations: [AvatarComponent, DateFormatFRPipe],
  exports: [AvatarComponent, DateFormatFRPipe],
})
export class WebappUserInterfaceModule {}
