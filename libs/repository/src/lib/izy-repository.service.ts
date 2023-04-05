import { HttpClient } from '@angular/common/http'
import { Inject, Injectable } from '@angular/core'
import { APP_CONFIG } from '@app/config'
import {
  Account,
  Accounts,
  DefaultProfile,
  Feature,
  Features,
  getFeatures,
  getProfiles,
  Profile,
  Profiles,
  TrainingModule,
} from '@izylearn/models'
import { BehaviorSubject, Observable } from 'rxjs'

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
  private _accounts$ = new BehaviorSubject<StoreAccounts>([])
  private _profiles$ = new BehaviorSubject<StoreProfiles>([])
  private _modules$ = new BehaviorSubject<StoreTrainingModules>([])
  private _features$ = new BehaviorSubject<StoreFeatures>([])

  public get accounts$(): Observable<Accounts> {
    return this._accounts$
  }

  public get profiles$(): Observable<Profiles> {
    return this._profiles$
  }

  public get features$(): Observable<Features> {
    return this._features$
  }
  private API_ACCOUNTS = this.appConfig.apiAccountsBaseURL
  constructor(
    @Inject(APP_CONFIG) private appConfig: any,
    private http: HttpClient
  ) {
    http.get<Accounts>(this.API_ACCOUNTS + 'accounts').subscribe({
      next: (result: Accounts) => {
        this._accounts$.next(result)
      },
    })
    http.get<Profiles>(this.API_ACCOUNTS + 'profiles').subscribe({
      next: (result: Profiles) => {
        console.log(result)

        this._profiles$.next(result)
      },
    })
    http.get<Features>(this.API_ACCOUNTS + 'features').subscribe({
      next: (result: Features) => {
        console.log(result)

        this._features$.next(result)
      },
    })
  }

  /**
   * Initialize l'application avec les informations de base de l'application
   * les profils de base et les features de base affectées au compte administrateur
   */
  initApp() {
    const profiles = getProfiles()
    const features = getFeatures()
    profiles.forEach((p) => {
      if (p.uuid === DefaultProfile.ADMINISTRATOR) p.features = features
    })

    localStorage.setItem(
      'profiles',
      JSON.stringify(
        profiles.map((p) => {
          ;(p as StoreProfile).uuids = p.features.map((f) => f.uuid)
          return p
        })
      )
    )
    localStorage.setItem('features', JSON.stringify(features))

    this._profiles$.next(JSON.parse(localStorage.getItem('profiles') || '[]'))
    this._features$.next(JSON.parse(localStorage.getItem('features') || '[]'))
  }

  private set(key: string, datas: any) {
    localStorage.setItem(key, JSON.stringify(datas))
  }

  private get(key: string): any {
    return JSON.parse(localStorage.getItem(key) || '[]')
  }

  upsertAccount(account: StoreAccount) {
    this.http.post(this.API_ACCOUNTS + 'accounts', account).subscribe({
      next: () => {
        this.http.get<Accounts>(this.API_ACCOUNTS + 'accounts').subscribe({
          next: (result: Accounts) => {
            this._accounts$.next(result)
          },
        })
      },
    })
  }

  removeAccounts(accounts: Accounts) {
    this.http
      .delete(this.API_ACCOUNTS + 'accounts', {
        params: {
          uuids: accounts.map((a) => a.uuid),
        },
      })
      .subscribe({
        next: () => {
          this.http.get<Accounts>(this.API_ACCOUNTS + 'accounts').subscribe({
            next: (result: Accounts) => {
              this._accounts$.next(result)
            },
          })
        },
      })
  }

  updateProfileAccounts(profile: Profile) {
    const accounts = this._accounts$.getValue()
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
    const accounts = this._accounts$.getValue()
    accounts.forEach((account) => {
      const index = account.profiles.findIndex((p) => p.uuid === profile.uuid)
      if (index !== -1) {
        account.profiles.splice(index, 1)
        this.upsertAccount(account)
      }
    })
  }

  addProfile(profile: Profile) {
    this.http.post(this.API_ACCOUNTS + 'profiles', profile).subscribe({
      next: (res) => {
        this.http.get<Profiles>(this.API_ACCOUNTS + 'profiles').subscribe({
          next: (result: Profiles) => {
            this._profiles$.next(result)
          },
        })
      },
    })
  }

  upsertProfile(profile: Profile) {
    this.http
      .put(
        this.API_ACCOUNTS + 'profiles/' + profile.uuid + '/features',
        {},
        {
          params: {
            uuids: profile.features.map((f) => f.uuid),
          },
        }
      )
      .subscribe({
        next: (result) => {
          console.log(result)
          this.http.get<Profiles>(this.API_ACCOUNTS + 'profiles').subscribe({
            next: (result: Profiles) => {
              console.log(result)

              this._profiles$.next(result)
            },
          })
        },
      })
  }

  removeProfile(profile: Profile) {
    this.http
      .delete(this.API_ACCOUNTS + 'profiles/', {
        params: {
          uuid: profile.uuid,
        },
      })
      .subscribe({
        next: (result) => {
          console.log(result)
          this.http.get<Profiles>(this.API_ACCOUNTS + 'profiles').subscribe({
            next: (result: Profiles) => {
              console.log(result)

              this._profiles$.next(result)
            },
          })
        },
      })
    const profiles = this.get('profiles') as Profiles
    const index = profiles.findIndex((p) => p.uuid === profile.uuid)
    if (index !== -1) profiles.splice(index, 1)
    this.set('profiles', profiles)
    this._profiles$.next(profiles)
    this.removeProfileAccounts(profile)
  }

  addFeature(feature: StoreFeature) {
    const features = this.get('features') as Features
    features.push(feature)
    this._features$.next(features)
  }
}
