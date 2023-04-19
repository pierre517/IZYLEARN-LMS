import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { TrainingModule, TrainingModules } from '@izylearn/shared/models'
import produce from 'immer'
import { BehaviorSubject, Observable } from 'rxjs'
import { v4 as uuid } from 'uuid'

@Injectable({
  providedIn: 'root',
})
export class TrainingModuleService {
  private _modules: TrainingModules = []

  private _modules$: BehaviorSubject<TrainingModules> =
    new BehaviorSubject<TrainingModules>([])

  public get modules$(): Observable<TrainingModules> {
    return this._modules$
  }

  constructor(private http: HttpClient) {
    this.http.get('http://localhost:7001/training-modules').subscribe({
      next: (result: any) => {
        this._modules$.next(result)
      },
    })

    this._modules$.subscribe((modules) => {
      this._modules = modules

      if (this._modules.length > 0)
        localStorage.setItem('modules', JSON.stringify(this._modules))
    })
    const modules = localStorage.getItem('modules')
    if (modules !== null) this._modules$.next(JSON.parse(modules))
  }

  public clearModule = () => {
    return {
      blockedBy: [],
      description: '',
      designation: '',
      duration: undefined,
      tags: [],
      skills: [],
      uuid: '',
      version: 0,
    } as TrainingModule
  }

  add(module: TrainingModule) {
    if (
      this._modules.find((m) => m.designation === module.designation) ===
      undefined
    )
      this._modules$.next([
        ...this._modules,
        produce(module, (draft) => {
          draft.uuid = uuid()
          draft.createdAt = new Date()
          draft.version += 1
        }),
      ])
  }
  remove(module: TrainingModule) {
    this._modules$.next(this._modules.filter((m) => m.uuid !== module.uuid))
  }
}
