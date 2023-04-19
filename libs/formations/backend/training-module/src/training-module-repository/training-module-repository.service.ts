import { Injectable } from '@nestjs/common'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'

import { ApiAuthConfigService } from '@izylearn/backend/api-auth'
import { v4 as uuid } from 'uuid'
import { TrainingModule, TrainingModules } from '../lib/models/models'
@Injectable()
export class TrainingModuleRepositoryService {
  private PATH = ApiAuthConfigService.datasPath

  private _trainingModules: TrainingModules = []

  public get trainingModules(): TrainingModules {
    return this._trainingModules
  }

  public createOrUpdate(trainingModule: TrainingModule): void {
    if (trainingModule.uuid === '') {
      trainingModule.uuid = uuid()
      trainingModule.version = 1
      trainingModule.createdAt = new Date()
      trainingModule.reviewedAt = null
      this._trainingModules.push(trainingModule)
    } else {
      const index = this._trainingModules.findIndex(
        (tm) => tm.uuid === trainingModule.uuid
      )
      if (index > -1) {
        this._trainingModules[index] = trainingModule
      }
    }

    this.persist('training-modules')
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
  }

  private persist(type: 'training-modules' | 'formations') {
    const datas = []
    if (type === 'training-modules') {
      datas.push(...this._trainingModules)
    }

    writeFileSync(this.PATH + type + '.json', JSON.stringify(datas), {
      encoding: 'utf8',
    })
  }
}
