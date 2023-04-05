import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
  NbButtonModule,
  NbCardModule,
  NbIconModule,
  NbInputModule,
  NbSelectModule,
  NbTabsetModule,
  NbTagModule,
  NbTooltipModule,
} from '@nebular/theme'
import { FormTrainingModuleComponent } from './form-training-module/form-training-module.component'

@NgModule({
  imports: [
    CommonModule,
    NbCardModule,
    NbIconModule,
    NbInputModule,
    NbButtonModule,
    FormsModule,
    NbSelectModule,
    NbTagModule,
    NbTooltipModule,
    NbTabsetModule,
  ],
  declarations: [FormTrainingModuleComponent],
  exports: [FormTrainingModuleComponent],
})
export class TrainingModuleModule {}
