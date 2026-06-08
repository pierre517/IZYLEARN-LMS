import { Component, effect, inject } from '@angular/core'
import { AllFeatures } from '@izylearn/shared/models'
import { authFeature } from '@izylearn/webapp/authentication'
import { FormTrainingModuleComponent } from '@izylearn/webapp/training-module'
import { NbDialogService, NbMenuItem, NbMenuModule, NbMenuService } from '@nebular/theme'
import { Store } from '@ngrx/store'

@Component({
    selector: 'izylearn-template-sidebar-controls',
    templateUrl: './sidebar-controls.component.html',
    styleUrls: ['./sidebar-controls.component.scss'],
    standalone: true,
    imports: [NbMenuModule],
})
export class SidebarControlsComponent {
  private store = inject(Store)
  private loggedUser = this.store.selectSignal(authFeature.selectLoggedUser)
  private s_menu = inject(NbMenuService)
  private s_dialog = inject(NbDialogService)
  items: NbMenuItem[] = []

  private asFeature(tag: string): boolean {
    return this.loggedUser()?.profile.features.find(f => f.tag === tag) !== undefined
  }

  constructor() {
    effect(() => {
      this.items = [
        {
          title: 'administration',
          icon: 'settings-2-outline',
          expanded: true,
          hidden: !this.asFeature('MANAGE_APPLICATION'),
          children: [
            { title: 'configuration izylearn', icon: 'settings-2-outline', link: '/configuration', hidden: false },
            { title: 'profils', icon: 'cube-outline', link: '/profiles', hidden: !this.asFeature('MANAGE_PROFILES') },
          ],
        },
        {
          title: 'comptes',
          icon: 'people-outline',
          hidden: !this.asFeature('MANAGE_ACCOUNTS'),
          children: [
            { title: 'comptes', icon: 'people-outline', link: '/accounts' },
            { title: 'nouveau compte', icon: 'plus-outline', hidden: true },
          ],
        },
        {
          title: 'formations',
          icon: 'bookmark-outline',
          hidden: !this.asFeature('MANAGE_PATHS'),
          children: [
            { title: 'formations', icon: 'bookmark-outline', link: '/formations' },
            { title: 'modules', icon: 'bookmark-outline', link: '/modules' },
            { title: 'module', icon: 'plus-outline' },
            { title: 'parcours de formation', icon: 'plus-outline' },
            { title: 'sessions', icon: 'book-outline' },
          ],
        },
        { title: 'formateurs (WIP)', icon: 'person-outline' },
        { title: 'documents (WIP)', icon: 'file-text-outline' },
      ]
    })
    this.s_menu.onItemClick().subscribe((bag: any) => {
      if (bag.item.title === 'module') this.s_dialog.open(FormTrainingModuleComponent)
    })
  }

  isFeatures(uuids: AllFeatures[]): boolean {
    return this.loggedUser()?.profile.features.find((f) => uuids.find((id) => id === f.uuid)) ? false : true
  }

  isFeature(uuid: AllFeatures): boolean {
    return this.loggedUser()?.profile.features.find((f) => f.uuid === uuid) ? false : true
  }
}
