import { Injectable } from '@angular/core'
import {
  Account,
  Accounts,
  FormationsWebappTrainingModule,
} from '@izylearn/shared/models'
import { BehaviorSubject, Observable, map } from 'rxjs'

export interface Reviewable {
  uuid: string
  version: number
  author: Account
  draft: boolean
  reviewers: Reviewers
  createdAt: Date
  validateAt?: Date
  comments: ReviewComment[]
}
export declare type Reviewables = Reviewable[]

export interface Reviewer {
  account: Account
  validate: boolean
}

export interface ReviewComment {
  author: Account
  comment: string
  commentedAt: Date
  mark: boolean
}

export declare type Reviewers = Reviewer[]

@Injectable({
  providedIn: 'root',
})
export class ReviewingRepositoryService {
  private _documents$ = new BehaviorSubject<Reviewables>(
    JSON.parse(localStorage.getItem('reviewables') || '[]')
  )

  public get documents$(): Observable<Reviewables> {
    return this._documents$
  }

  /**
   * retourne les documents a relire pour le compte passé en argument ( les documents deja validés sont ignorés)
   * @param uuid
   * @returns
   */
  public notifyAccount(uuid: string): Observable<Reviewables> {
    return this._documents$.pipe(
      map((documents) =>
        documents.filter(
          (doc) =>
            doc.draft &&
            doc.reviewers.find((r) => r.account.uuid === uuid && !r.validate)
        )
      )
    )
  }

  /**
   * L'utilisateur courant valide un module de formation
   * Le commentaire est obligatoire si validate est faux
   * @param trainingModuleUuid
   * @param reviewer
   * @param validate
   * @param comment
   * @returns
   */
  public validateTrainingModule(
    trainingModuleUuid: string,
    reviewer: Account,
    validate: boolean,
    comment?: ReviewComment
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!validate && !comment)
        reject(`Un commentaire est obligatoire pour un document refusé`)
      const document = this._documents$
        .getValue()
        .find((r) => r.uuid === trainingModuleUuid)
      if (document) {
        let flag = false
        document.reviewers = document.reviewers.map((r) => {
          if (r.account.uuid === reviewer.uuid) {
            r.validate = validate
            flag = true
          }
          return r
        })
        if (flag && comment) document.comments.push(comment)
        resolve(`le document est bien validé`)
      }
      reject(`Le document n'xiste pas`)
    })
  }

  /**
   * L'utilisateur courant soumet le module de formation a validation
   * @param trainingModule
   * @param author
   * @param reviewers
   */
  setTrainingModule(
    trainingModule: FormationsWebappTrainingModule,
    author: Account,
    reviewers: Accounts
  ) {
    const reviewables = this._documents$.getValue()
    reviewables.push({
      author,
      reviewers: reviewers.map((account) => {
        return {
          account,
          validate: false,
        } as Reviewer
      }),
      comments: [],
      createdAt: trainingModule.createdAt || new Date(),
      draft: true,
      uuid: trainingModule.uuid,
      version: trainingModule.version,
    })
    localStorage.setItem('reviewables', JSON.stringify(reviewables))
    this._documents$.next(reviewables)
  }

  markAsResolve(trainingModuleUuid: string)
}
