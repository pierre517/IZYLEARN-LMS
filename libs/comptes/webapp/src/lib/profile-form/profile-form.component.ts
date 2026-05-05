import { Component } from '@angular/core'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import { Feature, Features, Profile } from '@izylearn/shared/models'
import { NbDialogRef, NbCardModule, NbInputModule, NbCheckboxModule, NbButtonModule, NbTooltipModule } from '@nebular/theme'
import { FormsModule } from '@angular/forms';
import { NgClass, NgFor } from '@angular/common';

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
  profile: Profile = {
    color: '',
    designation: '',
    features: [],
    uuid: '',
  }

  features: Features = []

  constructor(
    private s_repo: IzyRepositoryService,
    protected dialog: NbDialogRef<any>
  ) {
    s_repo.features$
      .subscribe((features) => (this.features = features))
      .unsubscribe()
  }

  isFormValid(): boolean {
    return this.profile.designation !== '' && this.profile.color !== ''
  }
  addProfile(next: boolean) {
    this.s_repo.addProfile(this.profile)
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
