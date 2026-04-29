import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { SharedModule } from '@izylearn/shared'
import { NbCardModule, NbSpinnerModule, NbTooltipModule } from '@nebular/theme'
import { AvatarComponent } from './avatar/avatar.component'
import { DateFormatFRPipe } from './date-format-fr.pipe'
import { LoadingComponent } from './loading/loading.component'

@NgModule({
    imports: [
        CommonModule,
        SharedModule,
        NbTooltipModule,
        NbSpinnerModule,
        NbCardModule,
        AvatarComponent, DateFormatFRPipe, LoadingComponent,
    ],
    exports: [AvatarComponent, DateFormatFRPipe, LoadingComponent],
})
export class WebappUserInterfaceModule {}
