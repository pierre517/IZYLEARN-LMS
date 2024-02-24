import {
  IzyNotCreateException,
  IzyNotDeleteException,
  IzyNotFoundException,
  IzyNotUpdateException,
  IzyNotUpdateFeaturesOnProfileException,
} from '@izylearn/backend/izy-exception'
import { PersistenceService } from '@izylearn/backend/shared'
import { Profile, Profiles } from '@izylearn/shared/models'
import { Inject, Injectable } from '@nestjs/common'
import { FeaturesRepositoryService } from '../features/features-repository.service'

@Injectable()
export class ProfilesRepositoryService {
  constructor(
    @Inject('PROFILE_REPOSITORY')
    private readonly profilePersistence: PersistenceService<Profile>,
    private readonly featureService: FeaturesRepositoryService
  ) {}

  /**
   * Récupère les profils en base
   * @param uuids
   * @returns
   */
  async findProfiles(uuids: string[]): Promise<Profiles> {
    try {
      return Promise.resolve(
        (await this.profilePersistence.findAll()).filter((p) =>
          uuids.find((uuid) => uuid === p.uuid)
        )
      )
    } catch (e) {
      throw new IzyNotFoundException('')
    }
  }

  findProfile(uuid?: string): Promise<Profiles | Profile> {
    try {
      if (uuid !== undefined) {
        return this.profilePersistence.findOne(uuid)
      } else {
        return this.profilePersistence.findAll()
      }
    } catch (e) {
      throw new IzyNotFoundException(`${uuid}`)
    }
  }

  async createProfile(profile: Profile): Promise<Profile> {
    if (
      (
        await this.profilePersistence.findBy({
          designation: profile.designation,
        })
      ).length > 0
    )
      throw new IzyNotCreateException(`le profil existe déjà`)
    try {
      profile = await this.profilePersistence.save(profile)
      this.profilePersistence.flush()
      return Promise.resolve(profile)
    } catch (e) {
      this.profilePersistence.rollback()
      throw new IzyNotCreateException(`Le profil n'a pas pu etre créé`)
    }
  }

  /**
   * @description WIP
   *
   * supprime le profil de la base de donnée et envoie le profil pour une mise a jour des comptes
   **/
  async deleteProfile(uuid: string): Promise<boolean> {
    try {
      await this.profilePersistence.delete(uuid)
      this.profilePersistence.flush()
      return Promise.resolve(true)
    } catch (e) {
      // est ce qu'il faut rollback ?
      this.profilePersistence.rollback()
      throw new IzyNotDeleteException(`Le profil n'a pas pu être supprimé`)
    }
  }

  /**
   *
   * @param profile
   * @returns
   */
  async updateProfile(profile: Profile): Promise<Profile> {
    try {
      await this.profilePersistence.update(profile)
      this.profilePersistence.flush()
      return Promise.resolve(profile)
    } catch (e) {
      this.profilePersistence.rollback()
      throw new IzyNotUpdateException(profile)
    }
  }

  async getAdminProfile(): Promise<Profile> {
    const profile = (
      await this.profilePersistence.findBy({
        designation: 'administrateur',
      })
    )[0]
    return Promise.resolve(profile)
  }
  async getTraineeProfile(): Promise<Profile> {
    const profile = (
      await this.profilePersistence.findBy({
        designation: 'apprenant',
      })
    )[0]
    return Promise.resolve(profile)
  }

  async setFeatures(
    uuid: string,
    uuids: string[]
  ): Promise<{
    added: string[]
    removed: string[]
  }> {
    if (uuids.length === 0)
      throw new IzyNotUpdateFeaturesOnProfileException(
        'il est impossible de supprimer toutes les features'
      )
    const profile = await this.profilePersistence.findOne(uuid)
    const features = await this.featureService.findFeatures(uuids)

    const added = features
      .filter((f) => profile.features.find((s) => s.uuid !== profile.uuid))
      .filter((f) => !profile.features.find((s) => s.uuid === profile.uuid))
      .map((f) => f.uuid)
    const removed = profile.features
      .filter((f) => !features.find((s) => s.uuid === f.uuid))
      .map((f) => f.uuid)

    profile.features = features
    try {
      this.updateProfile(profile)
    } catch (e) {
      throw new IzyNotUpdateFeaturesOnProfileException({
        added: [],
        removed: [],
      })
    }
    return Promise.resolve({
      added,
      removed,
    })
  }
}
