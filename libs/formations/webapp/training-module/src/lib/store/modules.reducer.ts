import { TrainingModules } from '@izylearn/shared/models'
import { createFeature, createReducer, on } from '@ngrx/store'
import { modulesActions } from './modules.actions'

interface ModulesState {
  modules: TrainingModules
  loading: boolean
}

const initialState: ModulesState = {
  modules: [],
  loading: false,
}

export const modulesFeature = createFeature({
  name: 'modules',
  reducer: createReducer(
    initialState,
    on(modulesActions.loadModules, (state): ModulesState => ({ ...state, loading: true })),
    on(modulesActions.loadModulesSuccess, (state, { modules }): ModulesState => ({ ...state, modules, loading: false })),
    on(modulesActions.loadModulesFailure, (state): ModulesState => ({ ...state, loading: false })),
    on(modulesActions.addModule, (state): ModulesState => ({ ...state, loading: true })),
    on(modulesActions.addModuleSuccess, (state): ModulesState => ({ ...state, loading: false })),
    on(modulesActions.addModuleFailure, (state): ModulesState => ({ ...state, loading: false })),
    on(modulesActions.removeModule, (state): ModulesState => ({ ...state, loading: true })),
    on(modulesActions.removeModuleSuccess, (state): ModulesState => ({ ...state, loading: false })),
    on(modulesActions.removeModuleFailure, (state): ModulesState => ({ ...state, loading: false })),
  )
})