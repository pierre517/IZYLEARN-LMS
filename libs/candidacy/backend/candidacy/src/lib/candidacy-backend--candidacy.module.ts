import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { ApiCandidacyController } from '../api-candidacy/api-candidacy.controller'
import { CandidacyRepositoryService } from '../candidacy-repository/candidacy-repository.service'

@Module({
  imports: [HttpModule],
  controllers: [ApiCandidacyController],
  providers: [CandidacyRepositoryService],
  exports: [],
})
export class CandidacyBackendCandidacyModule {}
