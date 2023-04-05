import { Test, TestingModule } from '@nestjs/testing'
import { LoginSelectorController } from './login-selector.controller'

describe('LoginSelectorController', () => {
  let controller: LoginSelectorController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LoginSelectorController],
    }).compile()

    controller = module.get<LoginSelectorController>(LoginSelectorController)
  })

  it('should be defined', () => {
    expect(controller).toBeDefined()
  })
})
