import { Module } from '@nestjs/common'

import { IzyExceptionsFilter } from '@izylearn/backend/izy-exception'
import { FormationsBackendTrainingModuleModule } from '@izylearn/backend/training-module'
import { APP_FILTER } from '@nestjs/core'

@Module({
  imports: [FormationsBackendTrainingModuleModule],

  controllers: [],
  providers: [
    {
      provide: APP_FILTER,
      useClass: IzyExceptionsFilter,
    },
  ],
})
export class AppModule {}
