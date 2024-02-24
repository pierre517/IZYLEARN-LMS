import {
  IzyNotCreateException,
  IzyNotFoundException,
  IzyNotUpdateException,
  IzyNotUpdateProfilesOnAccountException,
} from '@izylearn/backend/izy-exception'
import { PersistenceService } from '@izylearn/backend/shared'
import { Account, Accounts, isAccount, Profiles } from '@izylearn/shared/models'
import { Inject, Injectable } from '@nestjs/common'
import { ProfilesRepositoryService } from '../profiles/profiles-repository.service'

@Injectable()
export class AccountsRepositoryService {
  constructor(
    @Inject('ACCOUNT_REPOSITORY')
    private readonly accountPersistence: PersistenceService<Account>,
    private readonly profilesService: ProfilesRepositoryService
  ) {}

  async isExist(account: Account): Promise<boolean> {
    const result = isAccount(await this.findAccount(account.uuid))
      ? true
      : false
    if (result) return Promise.resolve(true)
    else return Promise.reject(false)
  }

  /**
   *
   * @returns true if no accounts already in database
   */
  async emptyAccounts(): Promise<boolean> {
    return Promise.resolve(
      (await (await this.accountPersistence.findAll()).length) === 0
        ? true
        : false
    )
  }

  /**
   * @description DONE
   * @deprecated
   * @returns
   */
  async getAccount() {
    try {
      return await this.accountPersistence.findAll()
    } catch (e) {
      return Promise.reject(e.message)
    }
  }

  /**
   * @description : DONE
   * @param uuid
   * @returns
   */
  findAccount(uuid?: string): Promise<Accounts | Account> {
    try {
      if (uuid !== undefined) {
        return this.accountPersistence.findOne(uuid)
      } else {
        return this.accountPersistence.findAll()
      }
    } catch (e) {
      throw new IzyNotFoundException(`${uuid}`)
    }
  }

  /**
   *
   * @description DONE
   * @param username
   * @returns la liste des profils du compte correpondant au nom d'utilisateur
   */
  async findAccountProfilesByUsername(username: string): Promise<Profiles> {
    const accounts = await this.accountPersistence.findBy({ username })
    if (accounts.length !== 1) throw new IzyNotFoundException(username)
    const account = accounts[0]
    return Promise.resolve(account.profiles)
  }

  /**
   * @description DONE
   * @param account
   * @returns
   */
  async createAccount(account: Account): Promise<Account> {
    if (
      (
        await this.accountPersistence.findBy({
          username: account.username,
          email: account.email,
        })
      ).length > 0
    )
      throw new IzyNotCreateException(`le compte existe déjà`)
    try {
      account.creation = new Date()
      account = await this.accountPersistence.save(account)
      this.accountPersistence.flush()
      return Promise.resolve(account)
    } catch (e) {
      this.accountPersistence.rollback()
      throw new IzyNotCreateException(`Le compte n'a pas pu etre créé`)
    }
  }

  /**
   * @description DONE
   * @param account
   * @returns
   */
  async updateAccount(account: Account): Promise<Account> {
    try {
      await this.accountPersistence.update(account)
      this.accountPersistence.flush()
      return Promise.resolve(account)
    } catch (e) {
      this.accountPersistence.rollback()
      throw new IzyNotUpdateException(account)
    }
  }

  async updateAccounts(accounts: Accounts): Promise<Accounts> {
    try {
      await this.accountPersistence.updateAll(accounts)
      this.accountPersistence.flush()
      return Promise.resolve(accounts)
    } catch (e) {
      this.accountPersistence.rollback()
      throw new IzyNotUpdateException(accounts)
    }
  }

  /**
   * @description DONE
   * @param uuid
   * @returns
   */
  async deleteAccount(uuid: string): Promise<boolean> {
    try {
      await this.accountPersistence.delete(uuid)
      this.accountPersistence.flush()
      return Promise.resolve(true)
    } catch (e) {
      this.accountPersistence.rollback()
      return Promise.resolve(false)
    }
  }

  /**
   * @description DONE
   * @param uuid
   * @returns
   */
  async deleteAccounts(uuids: string[]): Promise<{
    removed: string[]
    notRemoved: string[]
  }> {
    const removed = []
    const notRemoved = []
    await Promise.all(
      uuids.map(async (uuid) => {
        const flag = await this.deleteAccount(uuid)
        if (flag) removed.push(uuid)
        else notRemoved.push(uuid)
      })
    )
    return { removed, notRemoved }
  }

  /**
   * La methode permet l'ajout et la suppression des profils.
   * @param uuid le compte sur lequel affecter les profils
   * @param uuids la listes des profils que l'on souhaite sur le compte (écrase l'ancienne liste)
   * @returns la liste des uuids des profils ajoutés au compte et ceux supprimés du compte
   */
  async setProfiles(
    uuid: string,
    uuids: string[]
  ): Promise<{
    added: string[]
    removed: string[]
  }> {
    if (uuids.length === 0)
      throw new IzyNotUpdateProfilesOnAccountException(
        'il est impossible de supprimer tous les profils'
      )
    const account = await this.accountPersistence.findOne(uuid)
    const profiles = await this.profilesService.findProfiles(uuids)
    const added = profiles
      .filter((p) => account.profiles.find((s) => s.uuid !== p.uuid))
      .filter((p) => !account.profiles.find((s) => s.uuid === p.uuid))
      .map((p) => p.uuid)
    const removed = account.profiles
      .filter((p) => !profiles.find((s) => s.uuid === p.uuid))
      .map((p) => p.uuid)

    account.profiles = profiles
    try {
      this.updateAccount(account)
    } catch (e) {
      throw new IzyNotUpdateProfilesOnAccountException({
        added: [],
        removed: [],
      })
    }
    return Promise.resolve({
      added,
      removed,
    })
  }

  /**
   * supprime le profil passé en argument de tous les comptes
   * @param uuid le profil a supprimer de tous les comptes
   */
  async cleanProfileFromAccounts(uuid: string): Promise<boolean> {
    const accounts = await this.accountPersistence.findAll()
    accounts.forEach((account) => {
      account.profiles = account.profiles.filter((p) => p.uuid !== uuid)
    })
    await this.updateAccounts(accounts)
    return Promise.resolve(true)
  }
}
