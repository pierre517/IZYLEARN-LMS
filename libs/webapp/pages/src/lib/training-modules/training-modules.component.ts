import { Component } from '@angular/core'
import {
  FormTrainingModuleComponent,
  TrainingModuleService,
} from '@izylearn/formations/webapp/training-module'
import { TrainingModule, TrainingModules } from '@izylearn/shared/models'
import { NbDialogService, NbMenuService } from '@nebular/theme'
import { BehaviorSubject, Observable } from 'rxjs'

@Component({
  selector: 'izylearn-training-modules',
  templateUrl: './training-modules.component.html',
  styleUrls: ['./training-modules.component.scss'],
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
