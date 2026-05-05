import { Component, Input } from '@angular/core'
import { TrainingModules } from '@izylearn/shared/models'
import { NbDialogRef, NbTagComponent, NbTagInputAddEvent, NbCardModule, NbIconModule, NbTooltipModule, NbTabsetModule, NbInputModule, NbSelectModule, NbOptionModule, NbTagModule, NbCheckboxModule, NbButtonModule } from '@nebular/theme'
import { TrainingModuleService } from '../training-module.service'
import { FormsModule } from '@angular/forms';
import { NgClass, NgFor, NgIf, AsyncPipe } from '@angular/common';

@Component({
    selector: 'izylearn-form-training-module',
    templateUrl: './form-training-module.component.html',
    styleUrls: ['./form-training-module.component.scss'],
    standalone: true,
    imports: [
        NbCardModule,
        NgClass,
        NbIconModule,
        NbTooltipModule,
        NbTabsetModule,
        NbInputModule,
        FormsModule,
        NbSelectModule,
        NgFor,
        NbOptionModule,
        NbTagModule,
        NbCheckboxModule,
        NgIf,
        NbButtonModule,
        AsyncPipe,
    ],
})
export class FormTrainingModuleComponent {
  @Input() module = this.s_module.clearModule()
  modules$ = this.s_module.modules$

  autovalidate = true

  reviewers: string[] = []

  modules: TrainingModules = []
  constructor(
    private s_module: TrainingModuleService,
    protected dialogRef: NbDialogRef<any>
  ) {}

  create() {
    this.s_module.add(this.module, this.reviewers).then(() => {
      this.clear()
      this.dialogRef.close()
    })
  }
  clear() {
    this.module = this.s_module.clearModule()
  }

  removeSkill(skill: NbTagComponent) {
    this.module.skills = this.module.skills?.filter((s) => s !== skill.text)
  }
  addSkill(skill: NbTagInputAddEvent) {
    if (!this.module.skills?.find((s) => s === skill.value))
      this.module.skills?.push(skill.value)
    skill.input.nativeElement.value = ''
  }
  removeTag(tag: NbTagComponent) {
    this.module.tags = this.module.tags?.filter((s) => s !== tag.text)
  }
  addTag(tag: NbTagInputAddEvent) {
    if (!this.module.tags?.find((s) => s === tag.value))
      this.module.tags?.push(tag.value)
    tag.input.nativeElement.value = ''
  }

  isFormValid() {
    return (
      this.module.designation !== '' &&
      this.module.duration !== undefined &&
      this.module.duration > 0 &&
      this.module.description !== '' &&
      this.isAutovalidates()
    )
  }

  isAutovalidates(): boolean {
    return (
      (this.autovalidate && this.reviewers.length >= 0) ||
      (!this.autovalidate && this.reviewers.length > 0)
    )
  }
}
