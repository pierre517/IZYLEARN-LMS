import { HttpModule } from '@nestjs/axios'
import { Global, Module } from '@nestjs/common'
import { DataClientService } from '../data-client/data-client.service'
import { NotificationClientService } from '../notification-client/notification-client.service'
import { ApiReviewController } from '../review/api-review.controller'
import { ReviewableRepositoryService } from '../reviewable-repository/reviewable-repository.service'

@Global()
@Module({
  imports: [HttpModule],
  controllers: [ApiReviewController],
  providers: [
    ReviewableRepositoryService,
    DataClientService,
    NotificationClientService,
  ],
  exports: [],
})
export class RelectureBackendReviewingModule {}
