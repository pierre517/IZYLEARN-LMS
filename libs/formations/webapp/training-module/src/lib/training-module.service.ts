import { HttpClient } from '@angular/common/http'
import { Inject, Injectable } from '@angular/core'
import { APP_CONFIG } from '@app/config'
import { TrainingModule, TrainingModules } from '@izylearn/shared/models'
import {
  BehaviorSubject,
  Observable,
  catchError,
  lastValueFrom,
  map,
  of,
} from 'rxjs'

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

  private loadDatas() {
    this.http.get(this.BASE_URL + 'training-modules').subscribe({
      next: (result: any) => {
        this._modules$.next(result)
        console.log(result)
      },
    })
  }

  constructor(
    private http: HttpClient,
    @Inject(APP_CONFIG) private appConfig: any
  ) {
    this.loadDatas()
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

  add(module: TrainingModule): Promise<boolean> {
    if (
      this._modules.find((m) => m.designation === module.designation) ===
      undefined
    )
      return lastValueFrom(
        this.http.post(this.BASE_URL + 'training-modules', module).pipe(
          catchError(() => {
            return of(false)
          }),
          map((res) => {
            this.loadDatas()
            return true
          })
        )
      )
    return lastValueFrom(of(false))
  }
  remove(uuid: string): Promise<boolean> {
    return lastValueFrom(
      this.http
        .delete(this.BASE_URL + 'training-modules', {
          params: {
            uuid,
          },
        })
        .pipe(
          catchError((err) => {
            return of(false)
          }),
          map((r) => {
            this.loadDatas()
            return true
          })
        )
    )
  }
}
