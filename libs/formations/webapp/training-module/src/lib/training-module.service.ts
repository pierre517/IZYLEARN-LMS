import { Injectable } from '@angular/core'
import { TrainingModule } from '@izylearn/shared/models'

@Injectable({
  providedIn: 'root',
})
export class TrainingModuleService {
  public clearModule = (): TrainingModule => ({
    blockedBy: [],
    description: '',
    designation: '',
    duration: undefined,
    tags: [],
    skills: [],
    uuid: '',
    version: 0,
  })
}