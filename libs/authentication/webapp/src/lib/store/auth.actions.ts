import { LoggedUser } from '@izylearn/shared/models'
import { createActionGroup, emptyProps, props } from '@ngrx/store'

export const authActions = createActionGroup({
  source: 'Auth',
  events: {
    'Login': props<{ username: string; password: string }>(),
    'Login Success': props<{ loggedUser: LoggedUser; profiles: Record<string, string> }>(),
    'Login Failure': props<{ error: any }>(),
    'Log As': props<{ profile: string }>(),
    'Log As Success': props<{ loggedUser: LoggedUser; profiles: Record<string, string> }>(),
    'Log As Failure': emptyProps(),
    'Logout': emptyProps(),
    'Logout Success': emptyProps(),
    'Logout Failure': emptyProps(),
  },
})