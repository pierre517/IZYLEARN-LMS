import { HttpService } from '@nestjs/axios'
import { Test, TestingModule } from '@nestjs/testing'
import { of } from 'rxjs'
import { AuthClientService } from './auth-client.service'

describe('AuthClientService', () => {
  const client = {
    get: jest.fn(),
  }
  let service: AuthClientService
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthClientService,
        {
          provide: HttpService,
          useValue: client,
        },
      ],
    }).compile()

    service = module.get<AuthClientService>(AuthClientService)
  })

  describe(`ikul`, () => {
    it(`ok`, () => {
      jest.spyOn(client, 'get').mockReturnValue(
        of({
          data: {
            uuid: '1',
          },
        })
      )

      service.getProfile('1').then((r) => console.log(r))
    })
  })
})
