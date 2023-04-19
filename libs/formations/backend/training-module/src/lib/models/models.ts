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
