import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { APP_CONFIG } from '@app/config'
import { Account, Feature, Profile, TrainingModule } from '@izylearn/shared/models'

// Exportées pour être utilisées dans les fichiers store
export interface StoreAccount extends Account { uuids?: string[] }
export type StoreAccounts = StoreAccount[]

export interface StoreProfile extends Profile { uuids?: string[] }
export type StoreProfiles = StoreProfile[]

export interface StoreFeature extends Feature { uuids?: string[] }
export type StoreFeatures = StoreFeature[]

export interface StoreTrainingModule extends TrainingModule { uuids?: string[] }
export type StoreTrainingModules = StoreTrainingModule[]

@Injectable({ providedIn: 'root' })
export class IzyRepositoryService {
  private appConfig = inject<any>(APP_CONFIG)
  private http = inject(HttpClient)
  private API_ACCOUNTS = this.appConfig.apiAccountsBaseURL

  // Chaque méthode retourne un Observable — c'est l'effect qui souscrit
  getAccounts() {
    return this.http.get<StoreAccounts>(this.API_ACCOUNTS + '/accounts')
  }

  getProfiles() {
    return this.http.get<StoreProfiles>(this.API_ACCOUNTS + '/profiles')
  }

  getFeatures() {
    return this.http.get<StoreFeatures>(this.API_ACCOUNTS + '/features')
  }

  upsertAccount(account: StoreAccount) {
    return this.http.post(this.API_ACCOUNTS + '/accounts', account)
  }

  removeAccounts(accounts: StoreAccounts) {
    return this.http.delete(this.API_ACCOUNTS + '/accounts', {
      params: { uuids: accounts.map((a) => a.uuid) },
    })
  }

  addProfile(profile: Profile) {
    return this.http.post(this.API_ACCOUNTS + '/profiles', profile)
  }

  upsertProfile(profile: Profile) {
    return this.http.put(
      this.API_ACCOUNTS + '/profiles/' + profile.uuid + '/features',
      {},
      { params: { uuids: profile.features.map((f) => f.uuid) } }
    )
  }

  removeProfile(profile: Profile) {
    return this.http.delete(this.API_ACCOUNTS + '/profiles/', {
      params: { uuid: profile.uuid },
    })
  }
}