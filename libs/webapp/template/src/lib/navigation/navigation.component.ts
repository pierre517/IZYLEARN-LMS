import { Component, OnInit } from '@angular/core'
import { Router } from '@angular/router'
import {
  DefaultProfile,
  getAvatar,
  getProfile,
  LoggedUser,
} from '@izylearn/shared/models'
import { AuthStateService } from '@izylearn/webapp/authentication'
import { NbMenuItem, NbMenuService } from '@nebular/theme'

@Component({
  selector: 'izylearn-template-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
})
export class NavigationComponent implements OnInit {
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
  menuAnonymous: NbMenuItem[] = [
    { title: 'se connecter', icon: 'log-in-outline', link: 'login' },
  ]

  constructor(
    private s_auth: AuthStateService,
    private s_menuitem: NbMenuService,
    private router: Router
  ) {
    this.user = s_auth.getLoggedUser()
    s_menuitem.onItemClick().subscribe((menuitem) => {
      if (menuitem.item.data === 'logout') s_auth.logout()
      if (menuitem.item.data === 'profile')
        router.navigateByUrl('/user-profile')
      if (menuitem.item.data === 'settings')
        router.navigateByUrl('/user-settings')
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
}
