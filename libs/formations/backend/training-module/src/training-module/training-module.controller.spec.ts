import { TrainingModule } from '@izylearn/shared/models'
import { Test } from '@nestjs/testing'
import { TrainingModuleRepositoryService } from '../training-module-repository/training-module-repository.service'
import { ApiTrainingModuleController } from './training-module.controller'
describe('ApiTrainingModuleController', () => {
  let apiTrainingModuleController: ApiTrainingModuleController
  const trainingModuleRepo = {
    create: jest.fn(),
  }
  let trainingModule: TrainingModule
  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        {
          provide: TrainingModuleRepositoryService,
          useValue: trainingModuleRepo,
        },
      ],
    }).compile()

    apiTrainingModuleController = module.get<ApiTrainingModuleController>(
      ApiTrainingModuleController
    )
    trainingModule = {
      blockedBy: [],
      description: 'description1',
      designation: 'designation1',
      tags: [],
      uuid: '',
      version: 1,
      reviewedAt: null,
      createdAt: new Date(),
    } as TrainingModule
  })

  describe('createTrainingModule', async () => {
    it('return 200')
  })
})
