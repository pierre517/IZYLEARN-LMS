import { NgFor } from '@angular/common'
import { Component, inject, signal } from '@angular/core'
import { TrainingModule } from '@izylearn/shared/models'
import {
  FormTrainingModuleComponent,
  TrainingModuleService,
} from '@izylearn/webapp/training-module'
import { NbButtonModule, NbCardModule, NbDialogService, NbIconModule, NbMenuService, NbPopoverModule, NbTooltipModule } from '@nebular/theme'
import { DateFormatFRPipe } from '../../../../user-interface/src/lib/date-format-fr.pipe'

@Component({
    selector: 'izylearn-training-modules',
    templateUrl: './training-modules.component.html',
    styleUrls: ['./training-modules.component.scss'],
    standalone: true,
    imports: [
        NbCardModule,
        NbButtonModule,
        NbPopoverModule,
        NbIconModule,
        NgFor,
      NbTooltipModule,
        DateFormatFRPipe,
    ],
})
export class TrainingModulesComponent {
  private s_module = inject(TrainingModuleService)
  private menu = inject(NbMenuService)
  private s_dialog = inject(NbDialogService)
  modules = this.s_module.modules
  selected = signal<TrainingModule | undefined>(undefined)

  select(module: TrainingModule) {
    this.selected.set(module)
  }
  edit(module: TrainingModule) {
    this.s_dialog.open(FormTrainingModuleComponent, {
      context: {
        module,
      },
    })
  }

  switchVersion(module: TrainingModule) {
    console.log('version up')
  }
  archive(module: TrainingModule) {
    console.log('archiver')
  }
  remove(module: TrainingModule) {
    this.s_module.remove(module.uuid)
  }
}
