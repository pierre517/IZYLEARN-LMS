import { Module } from '@nestjs/common'

import { ComptesBackendModule } from '@izylearn/backend/accounts'

@Module({
  imports: [ComptesBackendModule],
})
export class AppModule {}
