import { NgClass, NgFor } from '@angular/common'
import { Component, inject } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Feature, Profile } from '@izylearn/shared/models'
import { repositoryActions, repositoryFeature } from '@izylearn/webapp/repository'
import { NbButtonModule, NbCardModule, NbCheckboxModule, NbDialogRef, NbInputModule, NbTooltipModule } from '@nebular/theme'
import { Store } from '@ngrx/store'

@Component({
    selector: 'izylearn-profile-form',
    templateUrl: './profile-form.component.html',
    styleUrls: ['./profile-form.component.scss'],
    standalone: true,
    imports: [
        NbCardModule,
        NgClass,
        NbInputModule,
        FormsModule,
        NgFor,
        NbCheckboxModule,
        NbButtonModule,
        NbTooltipModule,
    ],
})
export class ProfileFormComponent {
  private store = inject(Store)
  protected dialog = inject<NbDialogRef<any>>(NbDialogRef)
  profile: Profile = {
    color: '',
    designation: '',
    features: [],
    uuid: '',
  }
  features = this.store.selectSignal(repositoryFeature.selectFeatures)


  isFormValid(): boolean {
    return this.profile.designation !== '' && this.profile.color !== ''
  }
  addProfile(next: boolean) {
    this.store.dispatch(repositoryActions.addProfile({ profile: this.profile }))
    if (!next) this.dialog.close()
  }
  clear() {
    this.profile = {
      color: '',
      designation: '',
      features: [],
      uuid: '',
    }
    this.dialog.close()
  }
  toggle(feature: Feature) {
    const index = this.profile.features.findIndex(
      (f) => f.uuid === feature.uuid
    )
    if (index === -1) this.profile.features.push(feature)
    else this.profile.features.splice(index, 1)
  }
}
