import { Component, inject } from '@angular/core'
import { AllFeatures } from '@izylearn/shared/models'
import { AuthStateService } from '@izylearn/webapp/authentication'
import { FormTrainingModuleComponent } from '@izylearn/webapp/training-module'
import { NbDialogService, NbMenuItem, NbMenuModule, NbMenuService } from '@nebular/theme'

@Component({
    selector: 'izylearn-template-sidebar-controls',
    templateUrl: './sidebar-controls.component.html',
    styleUrls: ['./sidebar-controls.component.scss'],
    standalone: true,
    imports: [NbMenuModule],
})
export class SidebarControlsComponent {
  private s_auth = inject(AuthStateService)
  private s_menu = inject(NbMenuService)
  private s_dialog = inject(NbDialogService)
  items: NbMenuItem[] = [
    {
      title: 'administration',
      icon: 'settings-2-outline',
      expanded: true,
      hidden: !this.s_auth.asFeature('MANAGE_APPLICATION'),
      children: [
        {
          title: 'configuration izylearn',
          icon: 'settings-2-outline',
          link: '/configuration',
          hidden: false,
        },
        {
          title: 'profils',
          icon: 'cube-outline',
          link: '/profiles',
          hidden: !this.s_auth.asFeature('MANAGE_PROFILES'),
        },
      ],
    },
    {
      title: 'comptes',
      icon: 'people-outline',
      hidden: !this.s_auth.asFeature('MANAGE_ACCOUNTS'),
      children: [
        {
          title: 'comptes',
          icon: 'people-outline',
          link: '/accounts',
        },
        {
          title: 'nouveau compte',
          icon: 'plus-outline',
          hidden: true,
        },
      ],
    },
    {
      title: 'formations',
      icon: 'bookmark-outline',
      hidden: !this.s_auth.asFeature('MANAGE_PATHS'),
      children: [
        {
          title: 'formations',
          icon: 'bookmark-outline',
          link: '/formations',
        },
        {
          title: 'modules',
          icon: 'bookmark-outline',
          link: '/modules',
        },
        {
          title: 'module',
          icon: 'plus-outline',
        },
        {
          title: 'parcours de formation',
          icon: 'plus-outline',
        },
        {
          title: 'sessions',
          icon: 'book-outline',
        },
      ],
    },
    {
      title: 'formateurs (WIP)',
      icon: 'person-outline',
    },
    {
      title: 'documents (WIP)',
      icon: 'file-text-outline',
    },
  ]

  constructor() {
    this.s_menu.onItemClick().subscribe((bag: any) => {
      if (bag.item.title === 'module') {
        this.s_dialog.open(FormTrainingModuleComponent)
      }
    })
  }

  isFeatures(uuids: AllFeatures[]): boolean {
    return this.s_auth
      .getLoggedUser()
      .profile.features.find((f) => uuids.find((id) => id === f.uuid))
      ? false
      : true
  }

  isFeature(uuid: AllFeatures): boolean {
    return this.s_auth
      .getLoggedUser()
      .profile.features.find((f) => f.uuid === uuid)
      ? false
      : true
  }
}
