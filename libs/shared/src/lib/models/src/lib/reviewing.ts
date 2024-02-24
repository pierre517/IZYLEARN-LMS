import { Account } from './deprecated-models'

export interface AbstractReviewable<T = any> {
  reviewable?: T
  author: string //  Le type Account est remplacé par l'uuid
  reviewers: string[] // Revoir le type Reviewer pour avoir que les uuids
}

export function isReviewable(
  value: AbstractReviewable<any>
): value is AbstractReviewable<any> {
  const reviewable = value as AbstractReviewable<any>

  try {
    let flag = false
    Object.keys(reviewable).map((k) => {
      if (k === ('author' || 'reviewable' || 'reviewers')) flag = true
    })
    return flag
  } catch {
    return false
  }
}

export interface Reviewable<T = any> extends AbstractReviewable {
  uuid: string
  documentType?: T // Lister tous les types de documents ici
  version: number
  draft: boolean
  createdAt: Date
  validateAt?: Date
  comments: ReviewComment[]
}
export declare type Reviewables<T = any> = Reviewable<T>[]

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
