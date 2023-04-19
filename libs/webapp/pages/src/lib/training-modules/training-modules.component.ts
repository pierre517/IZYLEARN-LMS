import { Component } from '@angular/core'
import { TrainingModuleService } from '@izylearn/formations/webapp/training-module'
import { TrainingModule, TrainingModules } from '@izylearn/shared/models'
import { NbMenuService } from '@nebular/theme'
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
    private menu: NbMenuService
  ) {}

  select(module: TrainingModule) {
    this.selected$.next(module)
  }
  edit(module: TrainingModule) {
    console.log('edit')
  }

  switchVersion(module: TrainingModule) {
    console.log('version up')
  }
  archive(module: TrainingModule) {
    console.log('archiver')
  }
}
