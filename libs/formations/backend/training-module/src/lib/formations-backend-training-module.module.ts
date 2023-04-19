import { HttpModule } from '@nestjs/axios'
import { Global, Module } from '@nestjs/common'
import { ApiTrainingModuleController } from '../api-training-module/api-training-module.controller'
import { TrainingModuleRepositoryService } from '../training-module-repository/training-module-repository.service'

@Global()
@Module({
  imports: [HttpModule],
  controllers: [ApiTrainingModuleController],
  providers: [TrainingModuleRepositoryService],
  exports: [],
})
export class FormationsBackendTrainingModuleModule {}
