import { Component } from '@angular/core'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import { Feature, Features, Profile } from '@izylearn/shared/models'
import { NbDialogRef } from '@nebular/theme'

@Component({
  selector: 'izylearn-profile-form',
  templateUrl: './profile-form.component.html',
  styleUrls: ['./profile-form.component.scss'],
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
