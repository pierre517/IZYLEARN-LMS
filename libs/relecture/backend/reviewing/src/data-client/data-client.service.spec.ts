import { Test, TestingModule } from '@nestjs/testing'
import { DataClientService } from './data-client.service'

describe('DataClientService', () => {
  let service: DataClientService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DataClientService],
    }).compile()

    service = module.get<DataClientService>(DataClientService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })
})
