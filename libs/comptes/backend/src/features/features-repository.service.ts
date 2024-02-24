import { IzyNotFoundException } from '@izylearn/backend/izy-exception'
import { PersistenceService } from '@izylearn/backend/shared'
import { Feature, Features } from '@izylearn/shared/models'
import { Inject, Injectable } from '@nestjs/common'

@Injectable()
export class FeaturesRepositoryService {
  constructor(
    @Inject('FEATURE_REPOSITORY')
    private readonly featurePersistence: PersistenceService<Feature>
  ) {}

  /**
   * Récupère les features en base
   * @param uuids
   * @returns
   */
  async findFeatures(uuids: string[]): Promise<Features> {
    try {
      return Promise.resolve(
        (await this.featurePersistence.findAll()).filter((p) =>
          uuids.find((uuid) => uuid === p.uuid)
        )
      )
    } catch (e) {
      throw new IzyNotFoundException('')
    }
  }

  findFeature(uuid?: string): Promise<Features | Feature> {
    try {
      if (uuid !== undefined) {
        return this.featurePersistence.findOne(uuid)
      } else {
        return this.featurePersistence.findAll()
      }
    } catch (e) {
      throw new IzyNotFoundException(`${uuid}`)
    }
  }
}
