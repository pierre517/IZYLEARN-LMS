import { Test, TestingModule } from '@nestjs/testing'
import { ApiAuthConfigService } from './api-auth-config.service'

describe('ApiAuthConfigService', () => {
  let service: ApiAuthConfigService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ApiAuthConfigService],
    }).compile()

    service = module.get<ApiAuthConfigService>(ApiAuthConfigService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
