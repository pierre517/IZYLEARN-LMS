import { Inject, Injectable } from '@nestjs/common'

import {
  IzyNotArchiveException,
  IzyNotCreateException,
  IzyNotDeleteException,
  IzyNotUpdateException,
} from '@izylearn/backend/izy-exception'
import { PersistenceService } from '@izylearn/backend/shared'
import { isDraftTrainingModule, TrainingModule } from '../lib/models/models'
@Injectable()
export class TrainingModuleRepositoryService {
  constructor(
    @Inject('TRAINING_MODULE_REPOSITORY')
    private readonly persistence: PersistenceService<TrainingModule>
  ) {}

  /**
   *
   * @param trainingModule
   * @returns
   */
  public async create(trainingModule: TrainingModule): Promise<TrainingModule> {
    try {
      trainingModule.version = 1
      trainingModule.createdAt = new Date()
      trainingModule.reviewedAt = null
      await this.persistence.save(trainingModule)
      this.persistence.flush()
      return Promise.resolve(trainingModule)
    } catch (e) {
      this.persistence.rollback()
      throw new IzyNotCreateException(
        `Le module de formation ${trainingModule.designation} n'a pas pu être créé`
      )
    }
  }

  public async retrieve(): Promise<TrainingModule[]> {
    return this.persistence.findAll()
  }

  public async update(trainingModule: TrainingModule): Promise<TrainingModule> {
    if (isDraftTrainingModule(trainingModule)) {
      try {
        await this.persistence.update(trainingModule)
        this.persistence.flush()
        return Promise.resolve(trainingModule)
      } catch (e) {
        this.persistence.rollback()
        throw new IzyNotUpdateException(
          `Le module ${trainingModule.designation} n'a pas pu être mis a jour`
        )
      }
    } else {
      this.persistence.rollback()
      throw new IzyNotUpdateException(
        `Le module ${
          (trainingModule as TrainingModule).designation
        } n'est pas en brouillon`
      )
    }
  }

  public async remove(uuid: string): Promise<string> {
    let trainingModule, message: string
    try {
      trainingModule = await this.persistence.findOne(uuid)
      if (isDraftTrainingModule(trainingModule)) {
        await this.persistence.delete(uuid)
        message = 'Le module a bien été supprimé'
      } else {
        trainingModule.archive = true
        await this.persistence.update(trainingModule)
        message = 'Le module a bien été archivé'
      }
      this.persistence.flush()
      return Promise.resolve(message)
    } catch (e) {
      this.persistence.rollback()
      throw new IzyNotDeleteException(
        `La suppression du module n'a pas pu être effectuée`
      )
    }
  }

  public async archive(uuid: string): Promise<TrainingModule> {
    try {
      const trainingModule = await this.persistence.findOne(uuid)
      if (!isDraftTrainingModule(trainingModule)) {
        trainingModule.archive = true
        await this.persistence.update(trainingModule)
        this.persistence.flush()
        return Promise.resolve(trainingModule)
      }
    } catch (e) {
      this.persistence.rollback()
      throw new IzyNotArchiveException('')
    }
  }

  public async undraftTrainingModule(trainingModule: TrainingModule) {
    const module = await this.persistence.findOne(trainingModule.uuid)
    if (
      isDraftTrainingModule(module) &&
      !isDraftTrainingModule(trainingModule)
    ) {
      try {
        await this.persistence.update(trainingModule)
        this.persistence.flush()
      } catch (e) {
        this.persistence.rollback()
        throw new IzyNotUpdateException(
          `Le passage en version finale n'a pas pu être effectuée`
        )
      }
    }
  }
}
