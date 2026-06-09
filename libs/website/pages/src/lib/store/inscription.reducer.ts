import { Trainings } from '@izylearn/shared/models'
import { createFeature, createReducer, on } from '@ngrx/store'
import { inscriptionActions } from './inscription.actions'

interface InscriptionState {
  trainings: Trainings
  responseAPI: string
  loading: boolean
}

const initialState: InscriptionState = {
  trainings: [],
  responseAPI: '',
  loading: false,
}

export const inscriptionFeature = createFeature({
  name: 'inscription',
  reducer: createReducer(
    initialState,
    on(inscriptionActions.loadTrainings, (state): InscriptionState => ({ ...state, loading: true })),
    on(inscriptionActions.loadTrainingsSuccess, (state, { trainings }): InscriptionState => ({ ...state, trainings, loading: false })),
    on(inscriptionActions.loadTrainingsFailure, (state): InscriptionState => ({ ...state, loading: false })),
    on(inscriptionActions.sendCandidacy, (state): InscriptionState => ({ ...state, loading: true })),
    on(inscriptionActions.sendCandidacySuccess, (state, { response }): InscriptionState => ({ ...state, responseAPI: response, loading: false })),
    on(inscriptionActions.sendCandidacyFailure, (state): InscriptionState => ({ ...state, loading: false })),
  )
})
