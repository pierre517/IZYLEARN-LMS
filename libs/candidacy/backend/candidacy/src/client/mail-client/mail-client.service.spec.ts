import { Candidacy } from '@izylearn/shared/models'
import { HttpService } from '@nestjs/axios'
import { Test, TestingModule } from '@nestjs/testing'
import { of } from 'rxjs'
import { MailClientService } from './mail-client.service'

describe('MailClientService', () => {
  let service: MailClientService
  const httpClient = { post: jest.fn(() => of()) }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MailClientService,
        {
          provide: HttpService,
          useValue: httpClient
        }
      ],
    }).compile()

    service = module.get<MailClientService>(MailClientService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })

  it(`Envoi d'un mail a partir d'un token et d'une candidature`, () => {
    const candidacy = { lastname: "remi" } as Candidacy
    const token = 'token'
    const route = 'https://localhost:6699/#/register-candidacy?token=' + token

    service.sendMail(token,candidacy)
    expect(httpClient.post).toHaveBeenCalledWith(
      expect.stringContaining('/api-mail/validation'),
      {
        lien: route,
        candidacy: candidacy,
      }
    );
  })
})
