export interface TrainingModule {
  uuid: string
  designation: string
  description: string
  version: number
  duration?: number
  archive?: boolean
  createdAt?: Date
  reviewedAt?: Date
  blockedBy: TrainingModules
  tags: string[]
  skills?: string[] // doit devenir une entité
  aims?: string
  means?: string
  qualifications?: string
}

export declare type TrainingModules = TrainingModule[]

export function isDraftTrainingModule(
  value: TrainingModule
): value is TrainingModule {
  return (
    value.uuid &&
    value.uuid !== '' &&
    (!value.reviewedAt || value.reviewedAt === null) &&
    value.createdAt &&
    value.createdAt !== null
  )
}

export function isNewTrainingModule(
  value: TrainingModule
): value is TrainingModule {
  return (
    (!value.uuid || value.uuid === '') &&
    (!value.version || value.version === 0) &&
    (!value.createdAt || value.createdAt === null)
  )
}
