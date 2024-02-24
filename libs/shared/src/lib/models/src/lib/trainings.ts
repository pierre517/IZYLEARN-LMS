import { v4 as uuid } from 'uuid'

export interface Training {
  uuid: string
  designation: string
  description: string
  version: number
  trainingModules: TrainingModules
}

export declare type Trainings = Training[]

export function generateDefaultTraining(): Trainings {
  return [
    {
      uuid: uuid(),
      designation: 'web',
      description: 'Formation portant sur le web',
      version: 1,
      trainingModules: [],
    },
    {
      uuid: uuid(),
      designation: 'dev',
      description: 'Formation portant sur le dev',
      version: 1,
      trainingModules: [],
    },
  ]
}

export interface TrainingModule {
  uuid: string
  designation: string
  description: string
  version: number
  duration?: number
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
