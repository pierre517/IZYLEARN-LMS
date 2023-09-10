import { ApiAuthConfigService } from '@izylearn/backend/api-auth'
import { AbstractReviewable, Reviewables } from '@izylearn/shared/models'
import { Injectable, Logger } from '@nestjs/common'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { Observable, of } from 'rxjs'
import { v4 as uuid } from 'uuid'

@Injectable()
export class ReviewableRepositoryService {
  private PATH = ApiAuthConfigService.datasPath

  private _reviewables: Reviewables = []

  public get reviewables(): Reviewables {
    return this._reviewables
  }

  constructor() {
    if (!existsSync(this.PATH)) {
      mkdirSync(this.PATH)
    }

    if (!existsSync(this.PATH + 'reviewables.json')) {
      writeFileSync(this.PATH + 'reviewables.json', JSON.stringify([]), {
        encoding: 'utf8',
      })
    }

    this._reviewables = JSON.parse(
      readFileSync(this.PATH + 'reviewables.json', {
        encoding: 'utf8',
      })
    )
  }

  addReviewable(reviewable: AbstractReviewable): Observable<Reviewables<any>> {
    this.reviewables.push({
      ...reviewable,
      comments: [],
      createdAt: new Date(),
      draft: true,
      reviewers: [],
      uuid: uuid(),
      version: reviewable.reviewable.version,
    })
    writeFileSync(
      this.PATH + 'reviewables.json',
      JSON.stringify(this.reviewables),
      {
        encoding: 'utf8',
      }
    )
    return of(this.reviewables)
  }

  validate(uuid, document, valid, comment) {
    Logger.warn('hello')
  }
}
