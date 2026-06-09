import { LoggedUser } from '@izylearn/shared/models'
import { createFeature, createReducer, on } from '@ngrx/store'
import { authActions } from './auth.actions'

export interface AuthState {
  loggedUser: LoggedUser | null
  profiles: Record<string, string>
  errorMessage: string
  loading: boolean
}

const rawLoggedUser = localStorage.getItem('logged_user')
const rawProfiles = localStorage.getItem('profiles')

const initialState: AuthState = {
  loggedUser: rawLoggedUser ? JSON.parse(rawLoggedUser) as LoggedUser : null,
  profiles: rawProfiles ? JSON.parse(rawProfiles) as Record<string, string> : {},
  errorMessage: '',
  loading: false,
}

export const authFeature = createFeature({
  name: 'auth',
  reducer: createReducer(
    initialState,
    on(authActions.login, authActions.logAs, authActions.logout,
      (state): AuthState => ({ ...state, loading: true, errorMessage: '' })),
    on(authActions.loginSuccess, authActions.logAsSuccess,
      (state, { loggedUser, profiles }): AuthState => ({ ...state, loggedUser, profiles, loading: false })),
    on(authActions.loginFailure,
      (state, { error }): AuthState => ({ ...state, errorMessage: error, loading: false })),
    on(authActions.logAsFailure, authActions.logoutFailure,
      (state): AuthState => ({ ...state, loading: false })),
    on(authActions.logoutSuccess,
      (state): AuthState => ({ ...state, loggedUser: null, profiles: {}, loading: false })),
  ),
})

export const { selectLoggedUser, selectProfiles, selectErrorMessage, selectLoading } = authFeature