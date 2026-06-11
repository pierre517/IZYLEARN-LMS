import { NgIf } from '@angular/common'
import { Component, effect, inject, OnInit } from '@angular/core'
import { Router } from '@angular/router'
import {
  DefaultProfile,
  getAvatar,
  getProfile,
  LoggedUser,
} from '@izylearn/shared/models'
import { authActions, authFeature } from '@izylearn/webapp/authentication'
import { NbActionsModule, NbContextMenuModule, NbMenuItem, NbMenuService, NbUserModule } from '@nebular/theme'
import { Store } from '@ngrx/store'

@Component({
    selector: 'izylearn-template-navigation',
    templateUrl: './navigation.component.html',
    styleUrls: ['./navigation.component.scss'],
    standalone: true,
    imports: [
      NgIf,
        NbActionsModule,
        NbContextMenuModule,
        NbUserModule,
    ],
})
export class NavigationComponent implements OnInit {
  private store = inject(Store)
  private loggedUser = this.store.selectSignal(authFeature.selectLoggedUser)
  private allProfiles = this.store.selectSignal(authFeature.selectProfiles)
  private s_menuitem = inject(NbMenuService)
  private router = inject(Router)
  title = ''
  show: any
  izy = 'izylearn'
  i = 0
  user: LoggedUser = {
    uuid: '',
    avatar: getAvatar(),
    email: '',
    profile: getProfile(DefaultProfile.ANONYMOUS),
    username: '',
  }
  menu: NbMenuItem[] = [
    { title: 'profil', icon: 'person-outline', data: 'profile', url: '/' },
    { title: 'paramètres', icon: 'settings-2-outline', data: 'settings' },
    { title: 'se déconnecter', icon: 'log-out-outline', data: 'logout' },
  ]
  profiles: NbMenuItem[] = []

  constructor() {
    effect(() => {
      const lu = this.loggedUser()
      if (lu) this.user = lu
      this.profiles = Object.entries(this.allProfiles())
        .filter(([uuid]) => lu?.profile.uuid !== uuid)
        .map(([uuid, title]) => ({ title, data: uuid }))
    })
    this.s_menuitem.onItemClick().subscribe((menuitem) => {
      switch (menuitem.tag) {
        case 'switchProfiles': this.switchProfiles(menuitem.item); break
        case 'userProfile': this.userProfile(menuitem.item); break
      }
    })
  }

  ngOnInit(): void {
    this.show = setInterval(() => { this.showTitle() }, 500)
  }

  showTitle() {
    if (this.i === this.izy.length) {
      this.i = 0
      clearInterval(this.show)
      setTimeout(() => {
        this.title = ''
        this.show = setInterval(() => { this.showTitle() }, 500)
      }, 2000)
    } else {
      this.title += this.izy.substring(this.i, this.i + 1)
      this.i++
    }
  }

  switchProfiles(item: NbMenuItem) {
    this.store.dispatch(authActions.logAs({ profile: item.data }))
  }

  userProfile(item: NbMenuItem) {
    if (item.data === 'logout') this.store.dispatch(authActions.logout())
    if (item.data === 'profile') this.router.navigateByUrl('/user-profile')
    if (item.data === 'settings') this.router.navigateByUrl('/user-settings')
  }
}
