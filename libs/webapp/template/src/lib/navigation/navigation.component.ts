import { Component, inject, OnInit } from '@angular/core'
import { Router } from '@angular/router'
import {
  DefaultProfile,
  getAvatar,
  getProfile,
  LoggedUser,
} from '@izylearn/shared/models'
import { AuthStateService } from '@izylearn/webapp/authentication'
import { NbActionsModule, NbContextMenuModule, NbMenuItem, NbMenuService, NbUserModule } from '@nebular/theme'

@Component({
    selector: 'izylearn-template-navigation',
    templateUrl: './navigation.component.html',
    styleUrls: ['./navigation.component.scss'],
    standalone: true,
    imports: [
        NbActionsModule,
        NbContextMenuModule,
        NbUserModule,
    ],
})
export class NavigationComponent implements OnInit {

  private s_auth = inject(AuthStateService)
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
    {
      title: 'profil',
      icon: 'person-outline',
      data: 'profile',
      url: '/',
    },
    {
      title: 'paramètres',
      icon: 'settings-2-outline',
      data: 'settings',
    },
    {
      title: 'se déconnecter',
      icon: 'log-out-outline',
      data: 'logout',
    },
  ]

  profiles: NbMenuItem[] = []

  constructor() {
    this.user = this.s_auth.getLoggedUser()
    this.s_auth.getProfiles().forEach((title, data) => {
      if (this.user.profile.uuid != data)
        this.profiles.push({
          title,
          data,
        })
    })

    this.s_menuitem.onItemClick().subscribe((menuitem) => {
      switch (menuitem.tag) {
        case 'switchProfiles':
          this.switchProfiles(menuitem.item)
          break
        case 'userProfile':
          this.userProfile(menuitem.item)
          break
      }
    })
  }
  ngOnInit(): void {
    this.show = setInterval(() => {
      this.showTitle()
    }, 500)
  }

  showTitle() {
    if (this.i === this.izy.length) {
      this.i = 0

      clearInterval(this.show)
      setTimeout(() => {
        this.title = ''
        this.show = setInterval(() => {
          this.showTitle()
        }, 500)
      }, 2000)
    } else {
      this.title += this.izy.substring(this.i, this.i + 1)
      this.i++
    }
  }

  switchProfiles(item: NbMenuItem) {
    this.s_auth.logAs(item.data)
  }

  userProfile(item: NbMenuItem) {
    if (item.data === 'logout') this.s_auth.logout()
    if (item.data === 'profile') this.router.navigateByUrl('/user-profile')
    if (item.data === 'settings') this.router.navigateByUrl('/user-settings')
  }
}
