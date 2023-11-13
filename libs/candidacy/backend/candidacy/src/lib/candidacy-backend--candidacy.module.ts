import { PersistenceService } from '@izylearn/backend/shared'
import { Candidacy } from '@izylearn/shared/models'
import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { CandidacyRepositoryService } from '../candidacy-repository/candidacy-repository.service'
import { ApiCandidacyController } from '../candidacy/candidacy.controller'
import { AccountClientService } from '../client/account-client/account-client.service'
import { AuthClientService } from '../client/auth-client/auth-client.service'
import { MailClientService } from '../client/mail-client/mail-client.service'

@Module({
  imports: [HttpModule],
  controllers: [ApiCandidacyController],
  providers: [CandidacyRepositoryService,AccountClientService,MailClientService,AuthClientService,
    {
      provide:"CANDIDACY_REPOSITORY",useValue:new PersistenceService<Candidacy>("candidacy")
    }],
  exports: [],
})
export class CandidacyBackendCandidacyModule {}
