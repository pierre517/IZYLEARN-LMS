import { HttpClient } from '@angular/common/http'
import { inject } from '@angular/core'
import { APP_CONFIG } from '@app/config'
import { AbstractReviewable, TrainingModule, TrainingModules } from '@izylearn/shared/models'
import { authFeature } from '@izylearn/webapp/authentication'
import { Actions, ROOT_EFFECTS_INIT, createEffect, ofType } from '@ngrx/effects'
import { concatLatestFrom } from '@ngrx/operators'
import { Store } from '@ngrx/store'
import { catchError, map, of, switchMap } from 'rxjs'
import { modulesActions } from './modules.actions'
import { modulesFeature } from './modules.reducer'

export const init$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(ROOT_EFFECTS_INIT),
      map(() => modulesActions.loadModules())
    ),
  { functional: true }
)

export const loadModules$ = createEffect(
  (actions$ = inject(Actions), http = inject(HttpClient), appConfig = inject<any>(APP_CONFIG)) =>
    actions$.pipe(
      ofType(modulesActions.loadModules),
      switchMap(() =>
        http.get<TrainingModules>(appConfig.apiFormationsBaseURL + '/training-modules').pipe(
          map((modules) => modulesActions.loadModulesSuccess({ modules })),
          catchError(() => of(modulesActions.loadModulesFailure({ error: 'Erreur chargement modules' })))
        )
      )
    ),
  { functional: true }
)

export const addModule$ = createEffect(
  (actions$ = inject(Actions), store = inject(Store), http = inject(HttpClient), appConfig = inject<any>(APP_CONFIG)) =>
    actions$.pipe(
      ofType(modulesActions.addModule),
      concatLatestFrom(() => store.select(authFeature.selectLoggedUser)),
      concatLatestFrom(() => store.select(modulesFeature.selectModules)),
      switchMap(([[{ module, reviewers }, loggedUser], modules]) => {
        if (modules.find((m: TrainingModule) => m.designation === module.designation) !== undefined) {
          return of(modulesActions.addModuleFailure({ error: 'Module déjà existant' }))
        }
        const data: TrainingModule | AbstractReviewable<TrainingModule> =
          reviewers.length === 0
            ? module
            : ({ author: loggedUser?.uuid ?? '', reviewers, reviewable: module } as AbstractReviewable<TrainingModule>)
        return http.post<boolean>(appConfig.apiFormationsBaseURL + '/training-modules', data).pipe(
          map(() => modulesActions.addModuleSuccess()),
          catchError(() => of(modulesActions.addModuleFailure({ error: 'Erreur ajout module' })))
        )
      })
    ),
  { functional: true }
)

export const reloadAfterAdd$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(modulesActions.addModuleSuccess),
      map(() => modulesActions.loadModules())
    ),
  { functional: true }
)

export const removeModule$ = createEffect(
  (actions$ = inject(Actions), http = inject(HttpClient), appConfig = inject<any>(APP_CONFIG)) =>
    actions$.pipe(
      ofType(modulesActions.removeModule),
      switchMap(({ uuid }) =>
        http.delete(appConfig.apiFormationsBaseURL + '/training-modules', { params: { uuid } }).pipe(
          map(() => modulesActions.removeModuleSuccess()),
          catchError(() => of(modulesActions.removeModuleFailure({ error: 'Erreur suppression module' })))
        )
      )
    ),
  { functional: true }
)

export const reloadAfterRemove$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(modulesActions.removeModuleSuccess),
      map(() => modulesActions.loadModules())
    ),
  { functional: true }
)

export const modulesEffects = {
  init$,
  loadModules$,
  addModule$,
  reloadAfterAdd$,
  removeModule$,
  reloadAfterRemove$,
}