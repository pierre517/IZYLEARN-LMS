import { Test, TestingModule } from '@nestjs/testing'
import { ApiTrainingModuleController } from './api-training-module.controller'

describe('ApiTrainingModuleController', () => {
  let controller: ApiTrainingModuleController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ApiTrainingModuleController],
    }).compile()

    controller = module.get<ApiTrainingModuleController>(
      ApiTrainingModuleController
    )
  })

  it('should be defined', () => {
    expect(controller).toBeDefined()
  })
})
