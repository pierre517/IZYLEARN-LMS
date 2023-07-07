import { TrainingModules } from "./models"

export interface Training {
  uuid: string
  designation:string
  description: string
  version: number
  trainingModules: TrainingModules
}

export declare type Trainings = Training[]
