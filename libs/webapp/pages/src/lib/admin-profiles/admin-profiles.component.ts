import { NgFor, NgIf, NgStyle } from '@angular/common'
import { Component, inject } from '@angular/core'
import {
  DefaultProfile,
  Feature,
  Profile,
  getProfile
} from '@izylearn/shared/models'
import { repositoryActions, repositoryFeature } from '@izylearn/webapp/repository'
import { NbAccordionModule, NbButtonModule, NbCardModule, NbCheckboxModule, NbIconModule, NbPopoverModule, NbTooltipModule } from '@nebular/theme'
import { Store } from '@ngrx/store'

@Component({
    selector: 'izylearn-admin-profiles',
    templateUrl: './admin-profiles.component.html',
    styleUrls: ['./admin-profiles.component.scss'],
    standalone: true,
    imports: [
        NbCardModule,
        NbAccordionModule,
        NgFor,
        NbIconModule,
        NgStyle,
        NbCheckboxModule,
        NbPopoverModule,
        NgIf,
        NbButtonModule,
        NbTooltipModule,
    ],
})
export class AdminProfilesComponent {
  private store = inject(Store)
  profiles = this.store.selectSignal(repositoryFeature.selectProfiles)
  features = this.store.selectSignal(repositoryFeature.selectFeatures)

  isAdmin(): string {
    return getProfile(DefaultProfile.ADMINISTRATOR).uuid
  }
  isReviewer(): string {
    return getProfile(DefaultProfile.REVIEWER).uuid
  }
  isExist(feature: Feature, profile: Profile): boolean {
    return profile.features.find((f) => f.uuid === feature.uuid) ? true : false
  }
  toggle(feature: Feature, profile: Profile) {
    const index = profile.features.findIndex((f) => f.uuid === feature.uuid)
    if (index === -1) profile.features.push(feature)
    else profile.features.splice(index, 1)
    this.store.dispatch(repositoryActions.upsertProfile({ profile }))
  }

  remove(profile: Profile) {
    this.store.dispatch(repositoryActions.removeProfile({ profile }))
  }
}
