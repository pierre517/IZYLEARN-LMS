import { IzyNotCreateException } from '@izylearn/backend/izy-exception'
import { Candidacy } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Test, TestingModule } from '@nestjs/testing'
import { of } from 'rxjs'
import { AuthClientService } from './auth-client.service'

describe('AuthClientService', () => {
  let service: AuthClientService
  let candidacy: Candidacy
  const httpClient = { post: jest.fn() }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthClientService,
        {
          provide: HttpService,
          useValue: httpClient
        }
      ],
    }).compile()

    service = module.get<AuthClientService>(AuthClientService)

    candidacy = {
      uuid: '1',
      lastname: 'last',
      firstname: 'first',
      email: 'mail.com',
      tel: '12',
      adress: 'adress',
      info: 'info',
      uuidTraining: '1',
      uuidAccount: '1'
    } as Candidacy

  })

  it('test creation du module AuthClientService', () => {
    expect(service).toBeDefined()
  })

  it(`recoit un token valide a partir de la candidature`, async () => {
    const token = "token"
    jest.spyOn(httpClient, 'post').mockReturnValue(of({ data: token }))
    const result = await service.getToken(candidacy);
    expect(result).toStrictEqual(token)
  })

  it(`Une erreur est survenu une IzyNotCreateException est levée`, async () => {
    jest.spyOn(httpClient,'post').mockRejectedValue(new IzyNotCreateException("tokenMail"))
  })
  try {
    service.getToken(candidacy);
  } catch (e) {
    expect(() => { service.getToken(candidacy) }).toThrow(Error)
  }

})
