import {
  IzyNotCreateException,
  IzyNotFoundException,
  IzyNotUpdateException,
  IzyNotUpdateProfilesOnAccountException,
} from '@izylearn/backend/izy-exception'
import { Account, getAvatar, Profiles } from '@izylearn/shared/models'
import { Test, TestingModule } from '@nestjs/testing'
import { ProfilesRepositoryService } from '../profiles/profiles-repository.service'
import { AccountsRepositoryService } from './accounts-repository.service'

describe('AccountsRepositoryService', () => {
  let service: AccountsRepositoryService
  let account1: Account
  const a_persistence = {
    flush: jest.fn(),
    rollback: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findBy: jest.fn(),
    findOne: jest.fn(),
    findAll: jest.fn(),
  }
  const profilesService = {
    findProfiles: jest.fn(),
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AccountsRepositoryService,
        {
          provide: 'ACCOUNT_REPOSITORY',
          useValue: a_persistence,
        },
        {
          provide: ProfilesRepositoryService,
          useValue: profilesService,
        },
      ],
    }).compile()

    account1 = {
      avatar: getAvatar(),
      creation: new Date(),
      email: 'email',
      isActive: true,
      password: 'password',
      profiles: [],
      username: 'username',
      uuid: '',
    }

    service = module.get<AccountsRepositoryService>(AccountsRepositoryService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })

  describe(`findAccount`, () => {
    it(`should return one account`, async () => {
      account1.uuid = '1'
      jest.spyOn(a_persistence, 'findOne').mockResolvedValue(account1)
      const account = await service.findAccount('1')
      expect(account).toBe(account1)
    })

    it(`should return array`, async () => {
      jest.spyOn(a_persistence, 'findAll').mockResolvedValue([account1])
      const accounts = await service.findAccount()
      expect(accounts).toStrictEqual([account1])
    })

    it(`should throw Not found exception`, async () => {
      account1.uuid = '1'
      try {
        await service.findAccount('1')
      } catch (e) {
        expect(a_persistence.rollback).toHaveBeenCalled()
      }
    })
  })

  describe(`findAccountProfilesByUsername`, () => {
    it(`should return empty list profiles`, async () => {
      jest.spyOn(a_persistence, 'findBy').mockResolvedValue([account1])
      const profiles = await service.findAccountProfilesByUsername(
        account1.username
      )
      expect(profiles).toBe(account1.profiles)
    })
    it(`should throw exception`, async () => {
      jest.spyOn(a_persistence, 'findBy').mockResolvedValue([])
      try {
        await service.findAccountProfilesByUsername(account1.username)
      } catch (e) {
        expect(e).toBeInstanceOf(IzyNotFoundException)
      }
    })
  })

  describe(`createAccount`, () => {
    it(`should create new account`, async () => {
      const savedAccount = Object.assign({}, account1)
      savedAccount.uuid = '1'
      jest.spyOn(a_persistence, 'findBy').mockResolvedValue([])
      jest.spyOn(a_persistence, 'save').mockResolvedValue(savedAccount)
      const newAccount = await service.createAccount(account1)

      expect(a_persistence.flush).toHaveBeenCalled()
      expect(newAccount.uuid).not.toBe('')
    })

    it(`should throw not create exception if already exists`, async () => {
      jest.spyOn(a_persistence, 'findBy').mockResolvedValue([account1])
      try {
        await service.createAccount(account1)
      } catch (e) {
        expect(e).toBeInstanceOf(IzyNotCreateException)
      }
    })
    it(`should throw not create exception on persistence error`, async () => {
      jest.spyOn(a_persistence, 'findBy').mockResolvedValue([])
      jest.spyOn(a_persistence, 'save').mockImplementation(() => {
        throw Error()
      })
      try {
        await service.createAccount(account1)
      } catch (e) {
        expect(a_persistence.rollback).toHaveBeenCalled()
        expect(e).toBeInstanceOf(IzyNotCreateException)
      }
    })
  })

  describe(`updateAccount`, () => {
    it(`should update account`, async () => {
      await service.updateAccount(account1)
      expect(a_persistence.flush).toHaveBeenCalled()
    })

    it(`should throw not update exception`, async () => {
      jest.spyOn(a_persistence, 'update').mockImplementation(() => {
        throw Error()
      })
      try {
        await service.updateAccount(account1)
      } catch (e) {
        expect(a_persistence.rollback).toHaveBeenCalled()
        expect(e).toBeInstanceOf(IzyNotUpdateException)
      }
    })
  })

  describe(`deleteAccount`, () => {
    it(`should remove account`, async () => {
      const result = await service.deleteAccount('1')
      expect(a_persistence.flush).toHaveBeenCalled()
      expect(result).toBeTruthy()
    })

    it(`should return false when not removed`, async () => {
      jest.spyOn(a_persistence, 'delete').mockImplementation(() => {
        throw new Error()
      })
      const result = await service.deleteAccount('1')
      expect(a_persistence.rollback).toHaveBeenCalled()
      expect(result).toBeFalsy()
    })
  })

  describe(`deleteAccounts`, () => {
    it(`remove all listed accounts`, async () => {
      const uuids = ['1', '2', '3']
      jest.spyOn(service, 'deleteAccount').mockImplementation((uuid) => {
        if (uuid === '1' || uuid === '3') return Promise.resolve(true)
        return Promise.resolve(false)
      })
      const result = await service.deleteAccounts(uuids)
      expect(result.removed).toStrictEqual(['1', '3'])
      expect(result.notRemoved).toStrictEqual(['2'])
    })
  })

  describe(`setProfiles`, () => {
    const profiles = [] as Profiles
    profiles.push(
      {
        uuid: '1',
        color: '',
        designation: '',
        features: [],
      },
      {
        uuid: '2',
        color: '',
        designation: '',
        features: [],
      },
      {
        uuid: '3',
        color: '',
        designation: '',
        features: [],
      }
    )
    it(`should set new profiles`, async () => {
      account1.profiles.push(profiles[0], profiles[2])
      account1.uuid = 'account1'
      const updatedAccount = Object.assign({}, account1)
      updatedAccount.profiles = [profiles[1], profiles[2]]
      jest
        .spyOn(profilesService, 'findProfiles')
        .mockResolvedValue([profiles[1], profiles[2]])
      jest.spyOn(a_persistence, 'findOne').mockResolvedValue(account1)
      jest.spyOn(service, 'updateAccount').mockResolvedValue(updatedAccount)
      const result = await service.setProfiles(account1.uuid, [
        profiles[1].uuid,
        profiles[2].uuid,
      ])

      expect(result.added).toStrictEqual([profiles[1].uuid])
      expect(result.removed).toStrictEqual([profiles[0].uuid])
      expect(service.updateAccount).toHaveBeenCalledWith(updatedAccount)
    })

    it(`should no profile added and two removed`, async () => {
      account1.profiles.push(profiles[0], profiles[1], profiles[2])
      account1.uuid = 'account1'
      jest
        .spyOn(profilesService, 'findProfiles')
        .mockResolvedValue([profiles[0]])
      jest.spyOn(a_persistence, 'findOne').mockResolvedValue(account1)
      const result = await service.setProfiles(account1.uuid, [
        profiles[0].uuid,
      ])
      expect(result.added).toStrictEqual([])
      expect(result.removed).toStrictEqual([profiles[1].uuid, profiles[2].uuid])
    })

    it(`should add two profiles add no remove`, async () => {
      account1.profiles.push(profiles[2])
      account1.uuid = 'account1'
      jest
        .spyOn(profilesService, 'findProfiles')
        .mockResolvedValue([profiles[0], profiles[1], profiles[2]])
      jest.spyOn(a_persistence, 'findOne').mockResolvedValue(account1)
      const result = await service.setProfiles(account1.uuid, [
        profiles[0].uuid,
        profiles[1].uuid,
        profiles[2].uuid,
      ])
      expect(result.added).toStrictEqual([profiles[0].uuid, profiles[1].uuid])
      expect(result.removed).toStrictEqual([])
    })

    it(`should throw error when uuids are empty`, async () => {
      account1.profiles.push(profiles[0], profiles[2])
      account1.uuid = 'account1'
      jest.spyOn(profilesService, 'findProfiles').mockResolvedValue(profiles)
      jest.spyOn(a_persistence, 'findOne').mockResolvedValue(account1)
      await expect(service.setProfiles(account1.uuid, [])).rejects.toThrow(
        IzyNotUpdateProfilesOnAccountException
      )
    })

    it(`should not update profiles when update throw exception`, async () => {
      account1.profiles.push(profiles[0], profiles[2])
      account1.uuid = 'account1'
      jest.spyOn(profilesService, 'findProfiles').mockResolvedValue(profiles)
      jest.spyOn(service, 'updateAccount').mockImplementation(() => {
        throw new Error()
      })
      jest.spyOn(a_persistence, 'findOne').mockResolvedValue(account1)
      await expect(
        service.setProfiles(account1.uuid, [profiles[1].uuid, profiles[2].uuid])
      ).rejects.toThrow(IzyNotUpdateProfilesOnAccountException)

      try {
        await service.setProfiles(account1.uuid, [
          profiles[1].uuid,
          profiles[2].uuid,
        ])
      } catch (e) {
        expect(e.response).toStrictEqual({ added: [], removed: [] })
      }
    })
  })
})
