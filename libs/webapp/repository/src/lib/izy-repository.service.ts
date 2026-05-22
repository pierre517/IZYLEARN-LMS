import { HttpClient } from '@angular/common/http'
import { inject, Injectable, signal } from '@angular/core'
import { APP_CONFIG } from '@app/config'
import {
  Account,
  Accounts,
  Feature,
  Features,
  Profile,
  Profiles,
  TrainingModule,
} from '@izylearn/shared/models'


interface StoreAccount extends Account {
  uuids?: string[]
}
declare type StoreAccounts = StoreAccount[]

interface StoreProfile extends Profile {
  uuids?: string[]
}
declare type StoreProfiles = StoreProfile[]

interface StoreFeature extends Feature {
  uuids?: string[]
}
declare type StoreFeatures = StoreFeature[]

interface StoreTrainingModule extends TrainingModule {
  uuids?: string[]
}
declare type StoreTrainingModules = StoreTrainingModule[]

@Injectable({
  providedIn: 'root',
})
export class IzyRepositoryService {
  private appConfig = inject<any>(APP_CONFIG)
  private http = inject(HttpClient)

  private _accounts = signal<StoreAccounts>([])
  private _profiles = signal<StoreProfiles>([])
  private _modules = signal<StoreTrainingModules>([])
  private _features = signal<StoreFeatures>([])

  readonly accounts = this._accounts.asReadonly()
  readonly profiles = this._profiles.asReadonly()
  readonly features = this._features.asReadonly()

  private API_ACCOUNTS = this.appConfig.apiAccountsBaseURL

  constructor() {
    this.http.get<Accounts>(this.API_ACCOUNTS + '/accounts').subscribe({
      next: (result: Accounts) => {
        this._accounts.set(result)
      },
    })
    this.http.get<Profiles>(this.API_ACCOUNTS + '/profiles').subscribe({
      next: (result: Profiles) => {
        this._profiles.set(result)
      },
    })
    this.http.get<Features>(this.API_ACCOUNTS + '/features').subscribe({
      next: (result: Features) => {
        this._features.set(result)
      },
    })
  }

  upsertAccount(account: StoreAccount) {
    this.http.post(this.API_ACCOUNTS + '/accounts', account).subscribe({
      next: () => {
        this.http.get<Accounts>(this.API_ACCOUNTS + '/accounts').subscribe({
          next: (result: Accounts) => {
            this._accounts.set(result)
          },
        })
      },
    })
  }

  removeAccounts(accounts: Accounts) {
    this.http
      .delete(this.API_ACCOUNTS + '/accounts', {
        params: {
          uuids: accounts.map((a) => a.uuid),
        },
      })
      .subscribe({
        next: () => {
          this.http.get<Accounts>(this.API_ACCOUNTS + '/accounts').subscribe({
            next: (result: Accounts) => {
              this._accounts.set(result)
            },
          })
        },
      })
  }

  updateProfileAccounts(profile: Profile) {
    const accounts = this._accounts()
    accounts.forEach((account) => {
      if (account.profiles.findIndex((p) => p.uuid === profile.uuid) !== -1) {
        account.profiles = account.profiles.map((p) =>
          p.uuid === profile.uuid ? profile : p
        )
        this.upsertAccount(account)
      }
    })
  }

  removeProfileAccounts(profile: Profile) {
    const accounts = this._accounts()
    accounts.forEach((account) => {
      const index = account.profiles.findIndex((p) => p.uuid === profile.uuid)
      if (index !== -1) {
        account.profiles.splice(index, 1)
        this.upsertAccount(account)
      }
    })
  }

  addProfile(profile: Profile) {
    this.http.post(this.API_ACCOUNTS + '/profiles', profile).subscribe({
      next: (res) => {
        this.http.get<Profiles>(this.API_ACCOUNTS + '/profiles').subscribe({
          next: (result: Profiles) => {
            this._profiles.set(result)
          },
        })
      },
    })
  }

  upsertProfile(profile: Profile) {
    this.http
      .put(
        this.API_ACCOUNTS + '/profiles/' + profile.uuid + '/features',
        {},
        {
          params: {
            uuids: profile.features.map((f) => f.uuid),
          },
        }
      )
      .subscribe()
  }

  removeProfile(profile: Profile) {
    this.http
      .delete(this.API_ACCOUNTS + '/profiles/', {
        params: {
          uuid: profile.uuid,
        },
      })
      .subscribe({
        next: () => {
          this.http.get<Profiles>(this.API_ACCOUNTS + '/profiles').subscribe({
            next: (result: Profiles) => {
              this._profiles.set(result)
            },
          })
        },
      })
  }
}
