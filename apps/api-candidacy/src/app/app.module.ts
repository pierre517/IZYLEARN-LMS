import { Module } from '@nestjs/common'

import { AxiosExceptionFilterFilter, HttpExceptionFilterFilter } from '@izylearn//backend//izy-exception'
import { CandidacyBackendCandidacyModule } from '@izylearn/candidacy/backend//candidacy'
import { APP_FILTER } from '@nestjs/core'
import { AppController } from './app.controller'
import { AppService } from './app.service'

@Module({
  imports: [CandidacyBackendCandidacyModule],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilterFilter
    },
    AppService,
    {
      provide: APP_FILTER,
      useClass: AxiosExceptionFilterFilter
    },
  ],
})
export class AppModule {}
