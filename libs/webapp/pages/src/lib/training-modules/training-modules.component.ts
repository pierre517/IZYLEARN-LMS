import { Component } from '@angular/core'
import { TrainingModule, TrainingModules } from '@izylearn/shared/models'
import {
  FormTrainingModuleComponent,
  TrainingModuleService,
} from '@izylearn/webapp/training-module'
import { NbDialogService, NbMenuService, NbCardModule, NbButtonModule, NbPopoverModule, NbIconModule, NbTooltipModule } from '@nebular/theme'
import { BehaviorSubject, Observable } from 'rxjs'
import { DateFormatFRPipe } from '../../../../user-interface/src/lib/date-format-fr.pipe';
import { NgFor, AsyncPipe } from '@angular/common';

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
        AsyncPipe,
        DateFormatFRPipe,
    ],
})
export class TrainingModulesComponent {
  modules$: Observable<TrainingModules> = this.s_module.modules$

  selected$ = new BehaviorSubject<TrainingModule | undefined>(undefined)

  constructor(
    private s_module: TrainingModuleService,
    private menu: NbMenuService,
    private s_dialog: NbDialogService
  ) {}

  select(module: TrainingModule) {
    this.selected$.next(module)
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
