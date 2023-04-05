import { Test, TestingModule } from '@nestjs/testing'
import { AuthClientAccountsService } from './auth-client-accounts.service'

describe('AuthClientAccountsService', () => {
  let service: AuthClientAccountsService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthClientAccountsService],
    }).compile()

    service = module.get<AuthClientAccountsService>(AuthClientAccountsService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
