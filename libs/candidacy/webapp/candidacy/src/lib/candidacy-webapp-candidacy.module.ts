import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { WebappUserInterfaceModule } from '@izylearn/webapp/user-interface'
import { NbAlertModule, NbButtonModule, NbCardModule, NbInputModule } from '@nebular/theme'
import { CreatePasswordComponent } from './create-password/create-password.component'

@NgModule({
    imports: [

        CommonModule,
        NbCardModule,
        NbInputModule,
        NbButtonModule,
        FormsModule,
        NbAlertModule,
        WebappUserInterfaceModule,
        CreatePasswordComponent
    ],
    exports: [CreatePasswordComponent],
})
export class CandidacyWebappCandidacyModule {}
