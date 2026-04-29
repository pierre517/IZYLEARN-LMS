import { Component, OnDestroy } from '@angular/core'
import { IzyRepositoryService } from '@izylearn/webapp/repository'
import {
  DefaultProfile,
  Feature,
  Features,
  Profile,
  Profiles,
  getProfile,
} from '@izylearn/shared/models'
import { Subscription } from 'rxjs'
import { NgFor, NgStyle, NgIf } from '@angular/common';
import { NbCardModule, NbAccordionModule, NbIconModule, NbCheckboxModule, NbPopoverModule, NbButtonModule, NbTooltipModule } from '@nebular/theme';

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
export class AdminProfilesComponent implements OnDestroy {
  profiles: Profiles = []
  features: Features = []

  private subscriptions = [] as Subscription[]

  constructor(private s_repo: IzyRepositoryService) {
    this.subscriptions.push(
      s_repo.profiles$.subscribe((profiles) => (this.profiles = profiles)),
      s_repo.features$.subscribe((features) => (this.features = features))
    )
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((sub) => sub.unsubscribe())
  }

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
