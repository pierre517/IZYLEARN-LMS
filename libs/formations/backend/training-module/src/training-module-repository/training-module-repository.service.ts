import { Injectable } from '@nestjs/common'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'

import { ApiAuthConfigService } from '@izylearn/backend/api-auth'

import { getNotifiedMessage } from '@izylearn/backend/shared'
import { generateDefaultTraining, Trainings } from '@izylearn/shared/models'
import { BackendMessage } from '@izylearn/webapp/notifications'
import { v4 as uuid } from 'uuid'
import {
  isDraftTrainingModule,
  isNewTrainingModule,
  TrainingModule,
  TrainingModules,
} from '../lib/models/models'
@Injectable()
export class TrainingModuleRepositoryService {
  private PATH = ApiAuthConfigService.datasPath

  private _trainingModules: TrainingModules = []
  private _trainings: Trainings = []

  public get trainingModules(): TrainingModules {
    return this._trainingModules
  }

  public get trainings(): Trainings {
    return this._trainings
  }

  public createOrUpdate(trainingModule: TrainingModule): BackendMessage {
    let isCreation = false
    if (isNewTrainingModule(trainingModule)) {
      trainingModule.uuid = uuid()
      trainingModule.version = 1
      trainingModule.createdAt = new Date()
      trainingModule.reviewedAt = null
      this._trainingModules.push(trainingModule)
      isCreation = true
    } else {
      this.updateDraftedTrainingModule(trainingModule)
    }
    this.persist('training-modules')
    if (isCreation) {
      return getNotifiedMessage({
        operation: 'CREATION',
        state: 'SUCCESS',
        status: 200,
        message:
          'Le module ' +
          trainingModule.designation +
          ' à bien été créé, les relecteurs selectionnés ont été averti.',
        payload: trainingModule,
      })
    } else {
      return getNotifiedMessage({
        operation: 'MISE A JOUR',
        state: 'SUCCESS',
        status: 200,
        message:
          'Le module ' +
          trainingModule.designation +
          ' à bien été mis a jour, les relecteurs sont avertis',
        payload: trainingModule,
      })
    }
  }

  updateDraftedTrainingModule(module: TrainingModule): boolean {
    if (isDraftTrainingModule(module)) {
      const index = this._trainingModules.findIndex(
        (tm) => tm.uuid === module.uuid
      )
      if (index > -1) {
        this._trainingModules[index] = module
      }
      return true
    }
    return false
  }

  public remove(uuid: string): BackendMessage {
    const idx = this.trainingModules.findIndex((tm) => tm.uuid === uuid)
    if (idx === -1)
      return getNotifiedMessage({
        status: 500,
        state: 'ERROR',
        operation: 'SUPPRESSION',
        message: "Le module de formation n'existe pas dans la base de données",
      })
    const module = this.trainingModules[idx] as TrainingModule
    const message = getNotifiedMessage({
      status: 200,
      operation: 'SUPPRESSION',
      message: '',
      state: 'INFO',
    })
    if (isDraftTrainingModule(module)) {
      this.trainingModules.splice(idx, 1)
      message.message =
        'Le module ' + module.designation + ' à bien été supprimé'
    } else {
      this.trainingModules[idx].archive = true
      message.message =
        'Le module ' +
        this.trainingModules[idx].designation +
        ' à bien été archivé'
    }
    this.persist('training-modules')
    message.state = 'SUCCESS'
    return message
  }

  constructor() {
    if (!existsSync(this.PATH)) {
      mkdirSync(this.PATH)
    }

    if (!existsSync(this.PATH + 'training-modules.json')) {
      writeFileSync(this.PATH + 'training-modules.json', JSON.stringify([]), {
        encoding: 'utf8',
      })
    }

    this._trainingModules = JSON.parse(
      readFileSync(this.PATH + 'training-modules.json', {
        encoding: 'utf8',
      })
    )

    /*** ajout de la persistance pour training */
    if (!existsSync(this.PATH + 'trainings.json')) {
      this._trainings = generateDefaultTraining()
      writeFileSync(this.PATH + 'trainings.json', JSON.stringify(this._trainings), {
        encoding: 'utf8',
      })

    }

    this._trainings = JSON.parse(
      readFileSync(this.PATH + 'trainings.json', {
        encoding: 'utf8',
      })
    )
  }
  /******************************************** */


  private persist(type: 'training-modules' | 'trainings') {
    const datas = []
    if (type === 'training-modules') {
      datas.push(...this._trainingModules)
    }
    if (type === 'trainings'){
      datas.push(...this._trainings)
    }

    writeFileSync(this.PATH + type + '.json', JSON.stringify(datas), {
      encoding: 'utf8',
    })
  }




}
