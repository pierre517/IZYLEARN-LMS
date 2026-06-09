import { HttpClient } from '@angular/common/http'
import { inject } from '@angular/core'
import { APP_CONFIG } from '@app/config'
import { Trainings } from '@izylearn/shared/models'
import { Actions, ROOT_EFFECTS_INIT, createEffect, ofType } from '@ngrx/effects'
import { catchError, map, of, switchMap } from 'rxjs'
import { inscriptionActions } from './inscription.actions'

export const init$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(ROOT_EFFECTS_INIT),
      map(() => inscriptionActions.loadTrainings())
    ),
  { functional: true }
)

export const loadTrainings$ = createEffect(
  (actions$ = inject(Actions), http = inject(HttpClient), appConfig = inject<any>(APP_CONFIG)) =>
    actions$.pipe(
      ofType(inscriptionActions.loadTrainings),
      switchMap(() =>
        http.get<Trainings>(
          appConfig.apiTrainingBaseURL + '/training-modules/trainings',
          { headers: { origin: appConfig.baseURL } }
        ).pipe(
          map((trainings) => inscriptionActions.loadTrainingsSuccess({ trainings })),
          catchError(() => of(inscriptionActions.loadTrainingsFailure({ error: 'Erreur chargement formations' })))
        )
      )
    ),
  { functional: true }
)

export const sendCandidacy$ = createEffect(
  (actions$ = inject(Actions), http = inject(HttpClient), appConfig = inject<any>(APP_CONFIG)) =>
    actions$.pipe(
      ofType(inscriptionActions.sendCandidacy),
      switchMap(({ candidacy }) =>
        http.post<string>(appConfig.apiCandidacyBaseURL + '/api-candidacy/new', candidacy).pipe(
          map((response) => inscriptionActions.sendCandidacySuccess({ response })),
          catchError(() => of(inscriptionActions.sendCandidacyFailure({ error: 'Erreur envoi candidature' })))
        )
      )
    ),
  { functional: true }
)

export const inscriptionEffects = {
  init$,
  loadTrainings$,
  sendCandidacy$,
}
