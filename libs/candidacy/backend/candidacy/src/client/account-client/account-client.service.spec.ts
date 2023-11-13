import { IzyNotCreateException } from '@izylearn/backend/izy-exception'
import { Account, Candidacy } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Test, TestingModule } from '@nestjs/testing'
import { of } from 'rxjs'
import { AccountClientService } from './account-client.service'


describe('AccountClientService',  () => {
  let service: AccountClientService
  let candidacy:Candidacy
  let account: Account
  const httpClient = { post: jest.fn() }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AccountClientService,
        {
          provide: HttpService,
          useValue: httpClient
        },
      ],
    }).compile()

    service = module.get<AccountClientService>(AccountClientService)

    candidacy = {
      uuid: '',
      lastname: 'last',
      firstname: 'first',
      email: 'mail.com',
      tel: '12',
      adress: 'adress',
      info: 'info',
      uuidTraining: '1',
      uuidAccount: '1'
    } as Candidacy

    account = {
      uuid: "1",
      username: "last",
      password: '',
      email: 'mail.com',
      profiles: [],
      creation: new Date(),
      isActive: false,
      avatar:{values:[1,2],binarie:'binary'}
    } as Account

  })

  it('test création de AccountClientService', () => {
    expect(service).toBeDefined()
  })

  it("test de la création d'un account a partir de la candidature", async () => {
    jest.spyOn(httpClient,'post').mockReturnValue(of({data:account}))
    const result = await service.createAccount(candidacy);
    expect(result).toStrictEqual(account)
  })

  it(`Une erreur est survenu une Error est levée`, async () => {
    jest.spyOn(httpClient,'post').mockRejectedValue(new IzyNotCreateException('account'))
  })
  try {
    service.createAccount(candidacy);
  } catch (e) {
    expect(() => { service.createAccount(candidacy) }).toThrow(Error)
  }

})
