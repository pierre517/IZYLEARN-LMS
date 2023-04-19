import { Test, TestingModule } from '@nestjs/testing'
import { TrainingModuleRepositoryService } from './training-module-repository.service'

describe('TrainingModuleRepositoryService', () => {
  let service: TrainingModuleRepositoryService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TrainingModuleRepositoryService],
    }).compile()

    service = module.get<TrainingModuleRepositoryService>(
      TrainingModuleRepositoryService
    )
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
