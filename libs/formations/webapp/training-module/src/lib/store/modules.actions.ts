import { TrainingModule, TrainingModules } from '@izylearn/shared/models'
import { createActionGroup, emptyProps, props } from '@ngrx/store'

export const modulesActions = createActionGroup({
  source: 'Modules',
  events: {
    'Load Modules': emptyProps(),
    'Load Modules Success': props<{ modules: TrainingModules }>(),
    'Load Modules Failure': props<{ error: string }>(),
    'Add Module': props<{ module: TrainingModule, reviewers: string[] }>(),
    'Add Module Success': emptyProps(),
    'Add Module Failure': props<{ error: string }>(),
    'Remove Module': props<{ uuid: string }>(),
    'Remove Module Success': emptyProps(),
    'Remove Module Failure': props<{ error: string }>(),
  }
})