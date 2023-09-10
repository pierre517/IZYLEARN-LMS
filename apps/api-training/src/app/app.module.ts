import { Module } from '@nestjs/common'

import { FormationsBackendTrainingModuleModule } from '@izylearn/api/formation'

@Module({
  imports: [FormationsBackendTrainingModuleModule],

  controllers: [],
  providers: [],
})
export class AppModule {}
