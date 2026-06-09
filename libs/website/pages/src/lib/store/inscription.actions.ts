import { Candidacy, Trainings } from '@izylearn/shared/models'
import { createActionGroup, emptyProps, props } from '@ngrx/store'

export const inscriptionActions = createActionGroup({
  source: 'Inscription',
  events: {
    'Load Trainings': emptyProps(),
    'Load Trainings Success': props<{ trainings: Trainings }>(),
    'Load Trainings Failure': props<{ error: string }>(),
    'Send Candidacy': props<{ candidacy: Candidacy }>(),
    'Send Candidacy Success': props<{ response: string }>(),
    'Send Candidacy Failure': props<{ error: string }>(),
  }
})
