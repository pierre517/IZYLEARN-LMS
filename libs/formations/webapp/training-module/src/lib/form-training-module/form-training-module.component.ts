import { NgClass, NgFor, NgIf } from '@angular/common'
import { Component, Input, inject } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbButtonModule, NbCardModule, NbCheckboxModule, NbDialogRef, NbIconModule, NbInputModule, NbOptionModule, NbSelectModule, NbTabsetModule, NbTagComponent, NbTagInputAddEvent, NbTagModule, NbTooltipModule } from '@nebular/theme'
import { Actions, ofType } from '@ngrx/effects'
import { Store } from '@ngrx/store'
import { take } from 'rxjs'
import { modulesActions } from '../store/modules.actions'
import { modulesFeature } from '../store/modules.reducer'
import { TrainingModuleService } from '../training-module.service'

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
    ],
})
export class FormTrainingModuleComponent {
  private s_module = inject(TrainingModuleService)
  private store = inject(Store)
  private actions$ = inject(Actions)
  protected dialogRef = inject<NbDialogRef<any>>(NbDialogRef)
  @Input() module = this.s_module.clearModule()
  modules = this.store.selectSignal(modulesFeature.selectModules)

  autovalidate = true
  reviewers: string[] = []

  create() {
    this.store.dispatch(modulesActions.addModule({ module: this.module, reviewers: this.reviewers }))
    this.actions$.pipe(
      ofType(modulesActions.addModuleSuccess, modulesActions.addModuleFailure),
      take(1)
    ).subscribe(() => {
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