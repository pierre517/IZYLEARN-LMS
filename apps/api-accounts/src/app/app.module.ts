import { Module } from '@nestjs/common'

import { ComptesBackendModule } from '@izylearn/api/accounts'

@Module({
  imports: [ComptesBackendModule],
})
export class AppModule {}
