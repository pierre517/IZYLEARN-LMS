import { createFeature, createReducer, on } from '@ngrx/store'
import { StoreAccounts, StoreFeatures, StoreProfiles } from '../izy-repository.service'
import { repositoryActions } from './repository.actions'

export interface RepositoryState {
  accounts: StoreAccounts
  profiles: StoreProfiles
  features: StoreFeatures
  loading: boolean
}

const initialState: RepositoryState = {
  accounts: [],
  profiles: [],
  features: [],
  loading: false,
}

export const repositoryFeature = createFeature({
  name: 'repository',
  reducer: createReducer(
    initialState,
    // on() = "quand cette action arrive, retourner ce nouvel état"
    // { ...state } = spread immutable obligatoire (jamais muter state directement)
    on(repositoryActions.loadAccounts, repositoryActions.loadProfiles, repositoryActions.loadFeatures,
      (state): RepositoryState => ({ ...state, loading: true })),
    on(repositoryActions.loadAccountsSuccess,
      (state, { accounts }): RepositoryState => ({ ...state, accounts, loading: false })),
    on(repositoryActions.loadProfilesSuccess,
      (state, { profiles }): RepositoryState => ({ ...state, profiles, loading: false })),
    on(repositoryActions.loadFeaturesSuccess,
      (state, { features }): RepositoryState => ({ ...state, features, loading: false })),
    on(repositoryActions.loadAccountsFailure, repositoryActions.loadProfilesFailure, repositoryActions.loadFeaturesFailure,
      (state): RepositoryState => ({ ...state, loading: false })),
  ),
})

// Selectors auto-générés — à utiliser dans les composants
// (pas besoin d'écrire createFeatureSelector/createSelector manuellement)
export const {
  selectAccounts,
  selectProfiles,
  selectFeatures,
  selectLoading,
} = repositoryFeature