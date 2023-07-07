import { Module } from '@nestjs/common'

import { CandidacyBackendCandidacyModule } from '@izylearn/candidacy/backend//candidacy'
import { AppController } from './app.controller'
import { AppService } from './app.service'

@Module({
  imports: [CandidacyBackendCandidacyModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
