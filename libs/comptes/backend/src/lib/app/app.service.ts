import { Accounts, Features, Profiles } from '@izylearn/shared/models'
import { Injectable } from '@nestjs/common'

import { environment } from '../environments/environment'

@Injectable()
export class AppService {
  // A supprimer quand IZ-194 est fini
  private PATH = environment.datasPath
  private accounts: Accounts = []
  private profiles: Profiles = []
  private features: Features = []

  /**
   * @description Supprimmer l'implémentation de persistance quand IZ-194 est fini
   * @param accountPersistence
   * @param profilePersistence
   * @param featurePersistence
   */
  // constructor(
  //   private readonly client: AuthClientService,
  //   @Inject('ACCOUNT_REPOSITORY')
  //   private readonly accountPersistence: PersistenceService<Account>,
  //   @Inject('PROFILE_REPOSITORY')
  //   private readonly profilePersistence: PersistenceService<Profile>,
  //   @Inject('FEATURE_REPOSITORY')
  //   private readonly featurePersistence: PersistenceService<Feature>
  // ) {
  //   // if (!existsSync(this.PATH)) {
  //   //   mkdirSync(this.PATH)
  //   // }
  //   // if (!existsSync(this.PATH + 'accounts.json')) {
  //   //   writeFileSync(
  //   //     this.PATH + 'accounts.json',
  //   //     JSON.stringify(this.accounts),
  //   //     {
  //   //       encoding: 'utf8',
  //   //     }
  //   //   )
  //   // }
  //   // if (!existsSync(this.PATH + 'features.json')) {
  //   //   this.features = generateDefaultFeatures()
  //   //   writeFileSync(
  //   //     this.PATH + 'features.json',
  //   //     JSON.stringify(this.features),
  //   //     {
  //   //       encoding: 'utf8',
  //   //     }
  //   //   )
  //   // }
  //   // if (!existsSync(this.PATH + 'profiles.json')) {
  //   //   this.profiles = generateDefaultProfiles()
  //   //   this.profiles = this.profiles.map((profile) => {
  //   //     if (profile.designation === 'administrateur') {
  //   //       return produce(profile, (next) => {
  //   //         next.features = this.features
  //   //       })
  //   //     }
  //   //     return profile
  //   //   })
  //   //   writeFileSync(
  //   //     this.PATH + 'profiles.json',
  //   //     JSON.stringify(this.profiles),
  //   //     {
  //   //       encoding: 'utf8',
  //   //     }
  //   //   )
  //   // }
  //   // this.accounts = JSON.parse(
  //   //   readFileSync(this.PATH + 'accounts.json', {
  //   //     encoding: 'utf8',
  //   //   })
  //   // )
  //   // this.profiles = JSON.parse(
  //   //   readFileSync(this.PATH + 'profiles.json', {
  //   //     encoding: 'utf8',
  //   //   })
  //   // )
  //   // this.features = JSON.parse(
  //   //   readFileSync(this.PATH + 'features.json', {
  //   //     encoding: 'utf8',
  //   //   })
  //   // )
  // }

  // /**
  //  * @description MIGRATE
  //  * @returns
  //  */
  // async getAccount() {
  //   try {
  //     return await this.accountPersistence.findAll()
  //   } catch (e) {
  //     return Promise.reject(e.message)
  //   }
  // }

  // isAccounts(): boolean {
  //   return this.accounts.length > 0
  // }

  // persist(datas: Accounts | Profiles | Features) {
  //   let filename = ''
  //   if (isAccounts(datas as Accounts)) filename = 'accounts.json'
  //   else if (isProfiles(datas as Profiles)) filename = 'profiles.json'
  //   else if (isFeatures(datas as Features)) filename = 'features.json'

  //   if (filename !== '')
  //     writeFileSync(this.PATH + filename, JSON.stringify(datas), {
  //       encoding: 'utf8',
  //     })
  // }

  // /**
  //  * @description : MIGRATE
  //  * @param uuid
  //  * @returns
  //  */
  // findAccount(uuid?: string): Promise<Accounts | Account> {
  //   try {
  //     if (uuid !== undefined) {
  //       return this.accountPersistence.findOne(uuid)
  //     } else {
  //       return this.accountPersistence.findAll()
  //     }
  //   } catch (e) {
  //     return Promise.reject(e)
  //   }
  // }
  // /**
  //  * @description MIGRATE
  //  * @param username
  //  * @returns
  //  */
  // findAccountProfilesByUsername(username: string): Profiles {
  //   const account = this.accounts.find((a) => a.username === username)
  //   if (!account) return []
  //   else return account.profiles
  // }

  // findProfile(uuid?: string): Profiles | Profile {
  //   console.warn(
  //     'app.service de apiaccount - findProfile - la liste de profil disponible : ',
  //     this.profiles
  //   )
  //   if (uuid) return this.profiles.find((pro) => pro.uuid === uuid)
  //   else return this.profiles
  // }
  // findFeature(uuid?: string): Features | Feature {
  //   if (uuid) return this.features.find((fea) => fea.uuid === uuid)
  //   else return this.features
  // }

  // getAdminProfile(): Profile {
  //   return this.profiles.find((p) => p.designation === 'administrateur')
  // }
  // getTraineeProfile(): Profile {
  //   return this.profiles.find((p) => p.designation === 'apprenant')
  // }

  // async createOrUpdateAccount(account: Account): Promise<
  //   | Account
  //   | {
  //       error: string
  //       property: string
  //     }
  // > {
  //   const accounts = await this.accountPersistence.findAll()
  //   const conflictualAccount = accounts.find(
  //     (acc) => acc.username === account.username && acc.email === account.email
  //   )
  //   console.log(accounts.length, account.uuid)

  //   // email + username === account
  //   if (conflictualAccount)
  //     return Promise.reject({
  //       error: 'conflict',
  //       property: 'username and email',
  //     })
  //   // mise a jour d'un compte existant
  //   if (account.uuid && account.uuid !== '') {
  //     console.log('mise ajour')

  //     try {
  //       const updatedAccount = await this.accountPersistence.update(account)
  //       this.accountPersistence.flush()
  //       return Promise.resolve(updatedAccount)
  //     } catch (e) {
  //       this.accountPersistence.rollback()
  //       return Promise.reject(e)
  //     }
  //   } else {
  //     //création d'un nouveau compte

  //     try {
  //       const createdAccount = await this.accountPersistence.save(account)
  //       if (await this.client.sendAccount(createdAccount)) {
  //         this.accountPersistence.flush()
  //         return Promise.resolve(createdAccount)
  //       } else {
  //         throw new Error()
  //       }
  //     } catch (e) {
  //       this.accountPersistence.rollback()
  //       return Promise.reject(e)
  //     }
  //   }
  // }

  // /**
  //  * @description DONE
  //  * @param uuid
  //  * @returns
  //  */
  // async deleteAccount(uuid: string): Promise<boolean> {
  //   try {
  //     await this.accountPersistence.delete(uuid)
  //   } catch (e) {
  //     this.accountPersistence.rollback()
  //     return Promise.resolve(false)
  //   }

  //   this.accountPersistence.flush()
  //   return Promise.resolve(true)
  // }

  // deleteAccounts(uuids: string[]): {
  //   removed: string[]
  //   notRemoved: string[]
  // } {
  //   const removed = []
  //   const notRemoved = []
  //   uuids.map((uuid) => {
  //     if (this.deleteAccount(uuid)) return removed.push(uuid)
  //     else notRemoved.push(uuid)
  //   })
  //   this.persist(this.accounts)
  //   return { removed, notRemoved }
  // }

  // createProfile(profile: Profile): Profile | undefined {
  //   if (profile.uuid && profile.uuid !== '') {
  //     return undefined
  //   }
  //   const p = this.profiles.find((pro) => pro.uuid === profile.uuid)
  //   if (!p) {
  //     profile.uuid = uuid()
  //     this.profiles.push(profile)
  //     this.persist(this.profiles)
  //     return profile
  //   }
  //   return undefined
  // }

  // deleteProfile(uuid: string): boolean {
  //   let isDeleted = false
  //   this.profiles = this.profiles.filter((profile) => {
  //     if (profile.uuid === uuid) {
  //       isDeleted = true
  //       return false
  //     }
  //     return true
  //   })

  //   this.persist(this.profiles)
  //   this.accounts = this.accounts.map((account) =>
  //     produce(account, (draft) => {
  //       draft.profiles = draft.profiles.filter(
  //         (profile) => profile.uuid !== uuid
  //       )
  //     })
  //   )
  //   this.persist(this.accounts)

  //   return isDeleted
  // }

  // setProfiles(uuid: string, uuids: string[]): boolean {
  //   const profiles = uuids.map((id) => {
  //     const profile = this.profiles.find((p) => p.uuid === id)
  //     if (profile) return profile
  //   })
  //   this.accounts = this.accounts.map((acc) => {
  //     if (acc.uuid === uuid) {
  //       return produce(acc, (draft) => {
  //         draft.profiles = profiles
  //       })
  //     } else {
  //       return acc
  //     }
  //   })
  //   this.persist(this.accounts)
  //   return true
  // }

  // setFeatures(uuid: string, uuids: string[]): boolean {
  //   const features = uuids.map((id) => {
  //     const feature = this.features.find((p) => p.uuid === id)
  //     if (feature) return feature
  //   })
  //   this.profiles = this.profiles.map((pro) => {
  //     if (pro.uuid === uuid) {
  //       return produce(pro, (draft) => {
  //         draft.features = features
  //       })
  //     } else {
  //       return pro
  //     }
  //   })
  //   this.persist(this.profiles)
  //   const profile = this.profiles.find((pro) => pro.uuid === uuid)
  //   if (profile) {
  //     this.accounts = this.accounts.map((acc) => {
  //       return produce(acc, (draft) => {
  //         draft.profiles = draft.profiles.map((pro) => {
  //           if (pro.uuid === profile.uuid) return profile
  //           return pro
  //         })
  //       })
  //     })
  //     this.persist(this.accounts)
  //   }
  //   return true
  // }
}
