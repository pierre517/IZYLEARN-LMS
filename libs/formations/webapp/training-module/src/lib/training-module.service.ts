import { HttpClient } from '@angular/common/http'
import { Inject, Injectable } from '@angular/core'
import { APP_CONFIG } from '@app/config'
import { TrainingModule, TrainingModules } from '@izylearn/shared/models'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class TrainingModuleService {
  private BASE_URL = this.appConfig.apiFormationsBaseURL
  private _modules: TrainingModules = []

  private _modules$: BehaviorSubject<TrainingModules> =
    new BehaviorSubject<TrainingModules>([])

  public get modules$(): Observable<TrainingModules> {
    return this._modules$
  }

  constructor(
    private http: HttpClient,
    @Inject(APP_CONFIG) private appConfig: any
  ) {
    this.http.get(this.BASE_URL + 'training-modules').subscribe({
      next: (result: any) => {
        this._modules$.next(result)
      },
    })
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
      this.http.post(this.BASE_URL + 'training-modules', module).subscribe({
        next: (res: any) => {
          this.http.get(this.BASE_URL + 'training-modules').subscribe({
            next: (result: any) => {
              this._modules$.next(result)
            },
          })
        },
      })
  }
  remove(module: TrainingModule) {
    this._modules$.next(this._modules.filter((m) => m.uuid !== module.uuid))
  }
}
