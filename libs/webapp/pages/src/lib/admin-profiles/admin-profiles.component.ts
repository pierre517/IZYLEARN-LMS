import { NgFor, NgIf, NgStyle } from '@angular/common'
import { Component, Signal } from '@angular/core'
import {
  DefaultProfile,
  Feature,
  Features,
  Profile,
  Profiles,
  getProfile
} from '@izylearn/shared/models'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import { NbAccordionModule, NbButtonModule, NbCardModule, NbCheckboxModule, NbIconModule, NbPopoverModule, NbTooltipModule } from '@nebular/theme'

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
  profiles: Signal<Profiles> = this.s_repo.profiles
  features: Signal<Features> = this.s_repo.features
  constructor(private s_repo: IzyRepositoryService) { }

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
    this.s_repo.upsertProfile(profile)
  }

  remove(profile: Profile) {
    this.s_repo.removeProfile(profile)
  }
}
