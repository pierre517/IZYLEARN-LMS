import { Module } from '@nestjs/common'
import { PersistenceService } from './data-access-layer/persistence.service'

@Module({
  controllers: [],
  providers: [PersistenceService],
  exports: [],
})
export class BackendSharedModule {}
