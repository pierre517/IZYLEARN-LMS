import { Component, ViewChild } from '@angular/core'
import { Profile, Profiles } from '@izylearn/shared/models'
import { NbSelectComponent } from '@nebular/theme'
import { tap } from 'rxjs'
import { AuthStateService } from '../auth-state.service'

@Component({
  selector: 'izylearn-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  profiles: Profiles = []

  username!: string

  password!: string

  profile!: Profile | undefined

  @ViewChild('selectProfiles', { static: true })
  selectProfiles?: NbSelectComponent

  searchProfile = 'renseignez vos identifiants'
  constructor(private s_authState: AuthStateService) {}

  connect(username: string, password: string) {
    this.s_authState.login(username, password, this.profile)
  }

  /**
   * Les profiles sont tous null
   */
  checkProfiles() {
    if (this.username === undefined || this.username === '') {
      this.searchProfile = 'renseignez vos identifiants'
      this.profiles = []
      if (this.selectProfiles) this.selectProfiles.writeValue(null)
      return
    }
    this.s_authState
      .getprofiles(this.username)
      .pipe(
        tap(() => {
          this.profiles = []
          this.searchProfile = 'recherche en cours...'
        }),
        tap((profiles: any) => {
          if (profiles && profiles.length > 0 && profiles[0] !== null)
            this.searchProfile = 'selectionnez un profil'
          else this.searchProfile = 'aucun profil trouvé pour le compte'
        })
      )
      .subscribe((profiles) => {
        console.log(profiles)
        if (profiles && profiles.length > 0 && profiles[0] !== null)
          this.profiles = profiles
        else {
          this.profiles = []
          if (this.selectProfiles) this.selectProfiles.writeValue(null)
        }
      })
  }

  formControl(): boolean {
    return !(
      this.username !== undefined &&
      this.username !== '' &&
      this.password !== undefined &&
      this.password !== '' &&
      this.profile !== undefined &&
      typeof this.profile === 'object'
    )
  }
}
