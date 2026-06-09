import { inject } from '@angular/core'
import { Actions, createEffect, ofType, ROOT_EFFECTS_INIT } from '@ngrx/effects'
import { catchError, map, mergeMap, of, switchMap } from 'rxjs'
import { IzyRepositoryService } from '../izy-repository.service'
import { repositoryActions } from './repository.actions'

// Chargement initial automatique dès que les effects sont prêts
export const init$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(ROOT_EFFECTS_INIT),
      // mergeMap pour dispatcher plusieurs actions en parallèle
      mergeMap(() => [
        repositoryActions.loadAccounts(),
        repositoryActions.loadProfiles(),
        repositoryActions.loadFeatures(),
      ])
    ),
  { functional: true }
)

export const loadAccounts$ = createEffect(
  (actions$ = inject(Actions), service = inject(IzyRepositoryService)) =>
    actions$.pipe(
      ofType(repositoryActions.loadAccounts),
      switchMap(() =>
        service.getAccounts().pipe(
          map((accounts) => repositoryActions.loadAccountsSuccess({ accounts })),
          catchError((error) => of(repositoryActions.loadAccountsFailure({ error })))
        )
      )
    ),
  { functional: true }
)

export const upsertAccount$ = createEffect(
  (actions$ = inject(Actions), service = inject(IzyRepositoryService)) =>
    actions$.pipe(
      ofType(repositoryActions.upsertAccount),
      switchMap(({ account }) =>
        service.upsertAccount(account).pipe(
          // Après la mutation, on recharge les données pour avoir le state à jour
          map(() => repositoryActions.loadAccounts()),
          catchError((error) => of(repositoryActions.loadAccountsFailure({ error })))
        )
      )
    ),
  { functional: true }
)

export const removeAccounts$ = createEffect(
  (actions$ = inject(Actions), service = inject(IzyRepositoryService)) =>
    actions$.pipe(
      ofType(repositoryActions.removeAccounts),
      switchMap(({ accounts }) =>
        service.removeAccounts(accounts).pipe(
          map(() => repositoryActions.loadAccounts()),
          catchError((error) => of(repositoryActions.loadAccountsFailure({ error })))
        )
      )
    ),
  { functional: true }
)

export const loadProfiles$ = createEffect(
  (actions$ = inject(Actions), service = inject(IzyRepositoryService)) =>
    actions$.pipe(
      ofType(repositoryActions.loadProfiles),
      switchMap(() =>
        service.getProfiles().pipe(
          map((profiles) => repositoryActions.loadProfilesSuccess({ profiles })),
          catchError((error) => of(repositoryActions.loadProfilesFailure({ error })))
        )
      )
    ),
  { functional: true }
)

export const addProfile$ = createEffect(
  (actions$ = inject(Actions), service = inject(IzyRepositoryService)) =>
    actions$.pipe(
      ofType(repositoryActions.addProfile),
      switchMap(({ profile }) =>
        service.addProfile(profile).pipe(
          map(() => repositoryActions.loadProfiles()),
          catchError((error) => of(repositoryActions.loadProfilesFailure({ error })))
        )
      )
    ),
  { functional: true }
)

export const upsertProfile$ = createEffect(
  (actions$ = inject(Actions), service = inject(IzyRepositoryService)) =>
    actions$.pipe(
      ofType(repositoryActions.upsertProfile),
      switchMap(({ profile }) =>
        service.upsertProfile(profile).pipe(
          map(() => repositoryActions.loadProfiles()),
          catchError((error) => of(repositoryActions.loadProfilesFailure({ error })))
        )
      )
    ),
  { functional: true }
)

export const removeProfile$ = createEffect(
  (actions$ = inject(Actions), service = inject(IzyRepositoryService)) =>
    actions$.pipe(
      ofType(repositoryActions.removeProfile),
      switchMap(({ profile }) =>
        service.removeProfile(profile).pipe(
          map(() => repositoryActions.loadProfiles()),
          catchError((error) => of(repositoryActions.loadProfilesFailure({ error })))
        )
      )
    ),
  { functional: true }
)

export const loadFeatures$ = createEffect(
  (actions$ = inject(Actions), service = inject(IzyRepositoryService)) =>
    actions$.pipe(
      ofType(repositoryActions.loadFeatures),
      switchMap(() =>
        service.getFeatures().pipe(
          map((features) => repositoryActions.loadFeaturesSuccess({ features })),
          catchError((error) => of(repositoryActions.loadFeaturesFailure({ error })))
        )
      )
    ),
  { functional: true }
)

// Objet exporté regroupant tous les effects — passé à provideEffects()
export const repositoryEffects = {
  init$,
  loadAccounts$,
  upsertAccount$,
  removeAccounts$,
  loadProfiles$,
  addProfile$,
  upsertProfile$,
  removeProfile$,
  loadFeatures$,
}