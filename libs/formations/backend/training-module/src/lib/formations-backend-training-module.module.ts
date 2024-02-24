import { PersistenceService } from '@izylearn/backend/shared'
import { TrainingModule } from '@izylearn/shared/models'
import { HttpModule } from '@nestjs/axios'
import { Global, Module } from '@nestjs/common'
import { TrainingModuleRepositoryService } from '../training-module-repository/training-module-repository.service'
import { ApiTrainingModuleController } from '../training-module/training-module.controller'

@Global()
@Module({
  imports: [HttpModule],
  controllers: [ApiTrainingModuleController],
  providers: [
    TrainingModuleRepositoryService,
    {
      provide: 'TRAINING_MODULE_REPOSITORY',
      useValue: new PersistenceService<TrainingModule>('training-modules'),
    },
  ],
  exports: [],
})
export class FormationsBackendTrainingModuleModule {}
