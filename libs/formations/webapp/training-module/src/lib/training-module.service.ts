import { HttpClient } from '@angular/common/http'
import { Injectable, inject, signal } from '@angular/core'
import { APP_CONFIG } from '@app/config'
import {
  AbstractReviewable,
  TrainingModule,
  TrainingModules,
} from '@izylearn/shared/models'
import { authFeature } from '@izylearn/webapp/authentication'
import { Store } from '@ngrx/store'
import { catchError, lastValueFrom, map, of } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class TrainingModuleService {


  private http = inject(HttpClient)
  private appConfig = inject<any>(APP_CONFIG)   // ← token : inject<any>(TOKEN)
  private store = inject(Store)
  private loggedUser = this.store.selectSignal(authFeature.selectLoggedUser)
  private _modules = signal<TrainingModules>([])
  private BASE_URL = this.appConfig.apiFormationsBaseURL

  readonly modules = this._modules.asReadonly()

  private loadDatas() {
    this.http.get(this.BASE_URL + '/training-modules').subscribe({
      next: (result: any) => {
        this._modules.set(result)
      },
    })
  }

  constructor() {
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

  add(module: TrainingModule, reviewers: string[] = []): Promise<boolean> {
    if (
      this._modules().find((m) => m.designation === module.designation) ===
      undefined
    ) {
      const data =
        reviewers.length === 0
          ? module
          : ({
            author: this.loggedUser()?.uuid ?? '',
              reviewers,
              reviewable: module,
            } as AbstractReviewable<TrainingModule>)
      return lastValueFrom(
        this.http.post<boolean>(this.BASE_URL + '/training-modules', data).pipe(
          catchError(() => {
            return of(false)
          }),
          map((res) => {
            this.loadDatas()
            return true
          })
        )
      )
    } else {
      return lastValueFrom(of(false))
    }
  }
  remove(uuid: string): Promise<boolean> {
    return lastValueFrom(
      this.http
        .delete(this.BASE_URL + '/training-modules', {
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
