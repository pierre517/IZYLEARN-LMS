import { PersistenceService } from '@izylearn/backend/shared'
import { Account, Feature, Profile } from '@izylearn/shared/models'
import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { AccountsRepositoryService } from '../accounts/accounts-repository.service'
import { AccountsController } from '../accounts/accounts.controller'
import { AuthClientService } from '../auth/auth-client/auth-client.service'
import { FeaturesRepositoryService } from '../features/features-repository.service'
import { FeaturesController } from '../features/features.controller'
import { DispatchService } from '../profiles/dispatch.service'
import { ProfilesRepositoryService } from '../profiles/profiles-repository.service'
import { ProfilesController } from '../profiles/profiles.controller'
import { AppController } from './app/app.controller'

@Module({
  imports: [HttpModule],
  controllers: [
    AccountsController,
    ProfilesController,
    FeaturesController,
    AppController,
  ],
  providers: [
    AuthClientService,
    AccountsRepositoryService,
    ProfilesRepositoryService,
    FeaturesRepositoryService,

    {
      provide: 'ACCOUNT_REPOSITORY',
      useValue: new PersistenceService<Account>('accounts'),
    },
    {
      provide: 'PROFILE_REPOSITORY',
      useValue: new PersistenceService<Profile>('profiles'),
    },
    {
      provide: 'FEATURE_REPOSITORY',
      useValue: new PersistenceService<Feature>('features'),
    },
    DispatchService,
  ],
  exports: [],
})
export class ComptesBackendModule {}
