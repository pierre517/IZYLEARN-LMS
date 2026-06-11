import { HttpClient } from '@angular/common/http'
import { inject } from '@angular/core'
import { Router } from '@angular/router'
import { APP_CONFIG } from '@app/config'
import { LoggedUser } from '@izylearn/shared/models'
import { Actions, createEffect, ofType } from '@ngrx/effects'
import { concatLatestFrom } from '@ngrx/operators'
import { Store } from '@ngrx/store'
import { catchError, map, of, switchMap, tap } from 'rxjs'
import { authActions } from './auth.actions'
import { authFeature } from './auth.reducer'

const login$ = createEffect(
  (actions$ = inject(Actions), http = inject(HttpClient), appConfig = inject<any>(APP_CONFIG)) =>
    actions$.pipe(
      ofType(authActions.login),
      switchMap(({ username, password }) =>
        http.post<{ jwt: string; user: LoggedUser; profiles: Record<string, string> }>(
          appConfig.apiAuthBaseURL + '/login',
          { username, password }
        ).pipe(
          map((r) => {
            localStorage.setItem('jwt', r.jwt)
            localStorage.setItem('logged_user', JSON.stringify(r.user))
            localStorage.setItem('profiles', JSON.stringify(r.profiles))
            return authActions.loginSuccess({ loggedUser: r.user, profiles: r.profiles })
          }),
          catchError((err) => of(authActions.loginFailure({ error: err.error })))
        )
      )
    ),
  { functional: true }
)

const loginNavigate$ = createEffect(
  (actions$ = inject(Actions), router = inject(Router)) =>
    actions$.pipe(
      ofType(authActions.loginSuccess),
      tap(() => router.navigateByUrl('/')),
    ),
  { functional: true, dispatch: false }
)

const loginFailureNavigate$ = createEffect(
  (actions$ = inject(Actions), router = inject(Router)) =>
    actions$.pipe(
      ofType(authActions.loginFailure),
      tap(() => router.navigateByUrl('/login')),
    ),
  { functional: true, dispatch: false }
)

const logAs$ = createEffect(
  (actions$ = inject(Actions), http = inject(HttpClient), appConfig = inject<any>(APP_CONFIG), store = inject(Store)) =>
    actions$.pipe(
      ofType(authActions.logAs),
      concatLatestFrom(() => store.select(authFeature.selectLoggedUser)),
      switchMap(([{ profile }, loggedUser]) =>
        http.post<{ jwt: string; user: LoggedUser; profiles: Record<string, string> }>(
          appConfig.apiAuthBaseURL + '/logAs',
          { user: loggedUser?.uuid, profile }
        ).pipe(
          map((r) => {
            localStorage.setItem('jwt', r.jwt)
            localStorage.setItem('logged_user', JSON.stringify(r.user))
            localStorage.setItem('profiles', JSON.stringify(r.profiles))
            return authActions.logAsSuccess({ loggedUser: r.user, profiles: r.profiles })
          }),
          catchError(() => of(authActions.logAsFailure()))
        )
      )
    ),
  { functional: true }
)

const logAsNavigate$ = createEffect(
  (actions$ = inject(Actions), router = inject(Router)) =>
    actions$.pipe(
      ofType(authActions.logAsSuccess, authActions.logAsFailure),
      tap(() => router.navigateByUrl('/unavailable').then(() => router.navigate(['/']))),
    ),
  { functional: true, dispatch: false }
)

const logout$ = createEffect(
  (actions$ = inject(Actions), http = inject(HttpClient), appConfig = inject<any>(APP_CONFIG), store = inject(Store)) =>
    actions$.pipe(
      ofType(authActions.logout),
      concatLatestFrom(() => store.select(authFeature.selectLoggedUser)),
      switchMap(([, loggedUser]) =>
        http.post(appConfig.apiAuthBaseURL + '/logout', { uuid: loggedUser?.uuid }).pipe(
          map(() => {
            localStorage.removeItem('jwt')
            localStorage.removeItem('logged_user')
            localStorage.removeItem('profiles')
            return authActions.logoutSuccess()
          }),
          catchError(() => of(authActions.logoutFailure()))
        )
      )
    ),
  { functional: true }
)

const logoutNavigate$ = createEffect(
  (actions$ = inject(Actions), router = inject(Router)) =>
    actions$.pipe(
      ofType(authActions.logoutSuccess),
      tap(() => router.navigateByUrl('/login')),
    ),
  { functional: true, dispatch: false }
)

const logoutFailureNavigate$ = createEffect(
  (actions$ = inject(Actions), router = inject(Router)) =>
    actions$.pipe(
      ofType(authActions.logoutFailure),
      tap(() => router.navigateByUrl('/unavailable').then(() => router.navigate(['/']))),
    ),
  { functional: true, dispatch: false }
)

export const authEffects = {
  login$,
  loginNavigate$,
  loginFailureNavigate$,
  logAs$,
  logAsNavigate$,
  logout$,
  logoutNavigate$,
  logoutFailureNavigate$,
}