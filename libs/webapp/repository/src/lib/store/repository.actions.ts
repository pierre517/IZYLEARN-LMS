import { Profile } from '@izylearn/shared/models'
import { createActionGroup, emptyProps, props } from '@ngrx/store'
import {
    StoreAccount,
    StoreAccounts,
    StoreFeatures,
    StoreProfile,
    StoreProfiles,
} from '../izy-repository.service'

export const repositoryActions = createActionGroup({
  source: 'Repository',
  events: {
    // emptyProps() = l'action ne transporte aucune donnée
    // props<{ ... }>() = l'action transporte des données
    'Load Accounts': emptyProps(),
    'Load Accounts Success': props<{ accounts: StoreAccounts }>(),
    'Load Accounts Failure': props<{ error: any }>(),
    'Upsert Account': props<{ account: StoreAccount }>(),
    'Remove Accounts': props<{ accounts: StoreAccounts }>(),

    'Load Profiles': emptyProps(),
    'Load Profiles Success': props<{ profiles: StoreProfiles }>(),
    'Load Profiles Failure': props<{ error: any }>(),
    'Add Profile': props<{ profile: Profile }>(),
    'Upsert Profile': props<{ profile: StoreProfile }>(),
    'Remove Profile': props<{ profile: StoreProfile }>(),

    'Load Features': emptyProps(),
    'Load Features Success': props<{ features: StoreFeatures }>(),
    'Load Features Failure': props<{ error: any }>(),
  },
})