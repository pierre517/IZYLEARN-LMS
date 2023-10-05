import {
  Account,
  Candidacy,
  Feature,
  Profile,
  Reviewable,
  Training,
  TrainingModule,
} from '@izylearn/shared/models'

export interface Repository<T = Persistable> {
  findOne(id: string): Promise<T>
  findAll(): Promise<T[]>
  save(entity: T): Promise<T>
  saveAll(entities: T[]): Promise<T[]>
  update(entity: T): Promise<T>
  updateAll(entities: T[]): Promise<T[]>
  delete(id: string): Promise<boolean>
  deleteAll(
    ids: string[]
  ): Promise<{ deletedCount: number; notDeletedIds: string[] }>
}

export declare type Persistable =
  | Training
  | TrainingModule
  | Account
  | Candidacy
  | Feature
  | Profile
  | Reviewable

export declare type PersistenceMessage =
  | 'NOT_EXIST'
  | 'NOT_REMOVE'
  | 'NOT_FIND'
  | 'NOT_SAVED'
  | 'NOT_UPDATED'

export class PersistenceException extends Error {
  constructor(message: PersistenceMessage) {
    super(message)
  }
}

export interface Criterias {
  [key: string]: any
}
