import { IzyNotCreateException, IzyNotDeleteException, IzyNotUpdateException } from '@izylearn/backend/izy-exception'
import { PersistenceService } from '@izylearn/backend/shared'
import {
  Candidacy
} from '@izylearn/shared/models'
import { Inject, Injectable } from '@nestjs/common'

@Injectable()
export class CandidacyRepositoryService {

  public create(candidacy: Candidacy): Promise<Candidacy> {
    try {
      const result = this.persistence.save(candidacy)
      this.persistence.flush()
      return Promise.resolve(result)
    } catch (error) {
      this.persistence.rollback()
      throw new IzyNotCreateException("Candidacy")
    }
  }

  public remove(uuid: string): void {
    try {
      this.persistence.delete(uuid)
      this.persistence.flush()
    } catch(error) {
      this.persistence.rollback()
      throw new IzyNotDeleteException("candidacy")
    }
  }

  public update(candidacy: Candidacy): Promise<Candidacy> {
    try {
      const CandidacyUpdate = this.persistence.update(candidacy)
      this.persistence.flush()
      return Promise.resolve(CandidacyUpdate)
    } catch (error) {
      this.persistence.rollback()
      throw new IzyNotUpdateException("candidacy")
    }
  }

  constructor(@Inject('CANDIDACY_REPOSITORY') private readonly persistence: PersistenceService<Candidacy>) { }
}
