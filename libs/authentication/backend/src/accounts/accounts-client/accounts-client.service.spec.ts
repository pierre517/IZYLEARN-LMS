import { Test, TestingModule } from '@nestjs/testing'
import { AccountsClientService } from './accounts-client.service'

describe('AccountsClientService', () => {
  let service: AccountsClientService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AccountsClientService],
    }).compile()

    service = module.get<AccountsClientService>(AccountsClientService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
