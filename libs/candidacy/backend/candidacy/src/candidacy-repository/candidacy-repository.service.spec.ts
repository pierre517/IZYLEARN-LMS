
describe('CandidacyRepositoryService', () => {
  it('should create', () => {
    expect(true).toBeTruthy()
  })
})
import { IzyNotCreateException, IzyNotDeleteException, IzyNotUpdateException } from '@izylearn/backend/izy-exception'
import { PersistenceException } from '@izylearn/backend/shared'
import { Candidacy } from '@izylearn/shared/models'
import { Test } from '@nestjs/testing'
import { CandidacyRepositoryService } from './candidacy-repository.service'

describe('CandidacyRepositoryService', () => {
  let repo: CandidacyRepositoryService
  let candidacy

  const mockPersistence = {
    flush: jest.fn(),
    rollback: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findOne: jest.fn(() => {
      return candidacy
    }),
  }

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        CandidacyRepositoryService,
        {
          provide: 'CANDIDACY_REPOSITORY',
          useValue: mockPersistence,
        },
      ],
    }).compile()
    repo = module.get<CandidacyRepositoryService>(
      CandidacyRepositoryService
    )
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
  })

  it('test création de CandidacyRepositoryService', () => {
    expect(repo).toBeDefined()
  })


  describe('Test method create', () => {

    it('la save est effectuée et une candidature est retourné avec une uuid', async () => {
      const newCandidacy = Object.assign({}, candidacy)
      newCandidacy.uuid = '1'
      jest.spyOn(mockPersistence, 'save').mockResolvedValue(newCandidacy)
      const result = await repo.create(candidacy)
      expect(mockPersistence.flush).toHaveBeenCalled()
      expect(result.uuid).not.toBe('')
    })


    it("Une erreur est survenue, roolback est exécutée et une IzyNotCreateException est leveé", async () => {
      mockPersistence.save.mockImplementation(() => {
        throw new PersistenceException('NOT_SAVED')
      })
      try {
        await repo.create(candidacy)
      } catch (e) {
        expect(mockPersistence.rollback).toHaveBeenCalled()
        expect(() => { repo.create(candidacy) }).toThrow(IzyNotCreateException)
      }
    })

    describe('Test method remove', () => {
      it('la suppression a été effectuée', async () => {
        await repo.remove('1')
        expect(mockPersistence.flush).toHaveBeenCalled()
      })

      it("Une erreur est survenue, roolback est exécutée et une IzyNotDeleteException est leveé",() => {
        mockPersistence.save.mockImplementation(() => {
          throw new PersistenceException('NOT_REMOVE')
        })
        try {
          repo.remove(candidacy)
        } catch (e) {
          expect(mockPersistence.rollback).toHaveBeenCalled()
          expect(() => { repo.remove(candidacy) }).toThrow(IzyNotDeleteException)
        }
      })
    })

    describe('Test method update', () => {
      it('la modification a été effectuée, une instance du nouvel enregistrement est retournée', async () => {
        jest.spyOn(mockPersistence, 'update').mockResolvedValue(candidacy)
        const result = await repo.update(candidacy)
        expect(mockPersistence.flush).toHaveBeenCalled()
        expect(result).toBe(candidacy)
      })

      it("Une erreur est survenue, roolback est exécutée et une IzyNotUpdateException est leveé",() => {
        mockPersistence.save.mockImplementation(() => {
          throw new PersistenceException('NOT_UPDATED')
        })
        try {
          repo.update(candidacy)
        } catch (e) {
          expect(mockPersistence.rollback).toHaveBeenCalled()
          expect(() => { repo.remove(candidacy) }).toThrow(IzyNotUpdateException)
        }
      })

    })


  })
})
