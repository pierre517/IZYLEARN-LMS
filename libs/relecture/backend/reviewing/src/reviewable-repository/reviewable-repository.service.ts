import { PersistenceService } from '@izylearn/backend/shared'
import { AbstractReviewable, Reviewable } from '@izylearn/shared/models'
import { Inject, Injectable, Logger } from '@nestjs/common'
import { v4 as uuid } from 'uuid'

@Injectable()
export class ReviewableRepositoryService {
  constructor(
    @Inject('REVIEW_REPOSITORY')
    private readonly reviewPersistence: PersistenceService<Reviewable>
  ) {}

  addReviewable(reviewable: AbstractReviewable): Promise<Reviewable<any>> {
    try {
      const reviewables = this.reviewPersistence.save({
        ...reviewable,
        comments: [],
        createdAt: new Date(),
        draft: true,
        reviewers: [],
        uuid: uuid(),
        version: reviewable.reviewable.version,
      })
      this.reviewPersistence.flush()
      return reviewables
    } catch (e) {
      this.reviewPersistence.rollback()
      return Promise.reject({})
    }
  }

  validate(uuid, document, valid, comment) {
    Logger.warn('hello')
  }
}
