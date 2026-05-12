import { Injectable, signal } from '@angular/core'
import {
  Account,
  Accounts,
  Reviewables,
  ReviewComment,
  Reviewer,
  TrainingModule
} from '@izylearn/shared/models'



@Injectable({
  providedIn: 'root',
})
export class RelectureWebappReviewingRepositoryService {
  private _documents = signal<Reviewables>(
    JSON.parse(localStorage.getItem('reviewables') || '[]')
  )
  readonly documents = this._documents.asReadonly()

  /**
   * retourne les documents a relire pour le compte passé en argument ( les documents deja validés sont ignorés)
   * @param uuid
   * @returns
   */
  public notifyAccount(uuid: string): Reviewables {
    return this._documents().filter(
      (doc) =>
        doc.draft &&
        doc.reviewers.find((r) => r.account.uuid === uuid && !r.validate)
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
      const document = this._documents()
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
    trainingModule: TrainingModule,
    author: Account,
    reviewers: Accounts
  ) {
    const reviewables = this._documents()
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
    this._documents.set(reviewables)
  }
}
