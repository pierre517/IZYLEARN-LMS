import { v4 as uuid } from 'uuid'
import { TrainingModules } from "./models"

export interface Training {
  uuid: string
  designation:string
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
      trainingModules: []
    },
    {
      uuid: uuid(),
      designation: 'dev',
      description: 'Formation portant sur le dev',
      version: 1,
      trainingModules: []
    },
  ]
}

