import {
  IzyNotCreateException,
  IzyNotDeleteException,
  IzyNotUpdateException,
} from '@izylearn/backend/izy-exception'
import { TrainingModule } from '@izylearn/shared/models'
import { Test } from '@nestjs/testing'
import * as utils from '../lib/models/models'
import { TrainingModuleRepositoryService } from './training-module-repository.service'

describe('TrainingModuleRepositoryService', () => {
  let repo: TrainingModuleRepositoryService
  let trainingModule1
  let trainingModule2

  const mockPersistence = {
    flush: jest.fn(),
    rollback: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findOne: jest.fn(() => {
      return trainingModule1
    }),
  }

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        TrainingModuleRepositoryService,
        {
          provide: 'TRAINING_MODULE_REPOSITORY',
          useValue: mockPersistence,
        },
      ],
    }).compile()
    repo = module.get<TrainingModuleRepositoryService>(
      TrainingModuleRepositoryService
    )
    trainingModule1 = {
      blockedBy: [],
      description: 'description1',
      designation: 'designation1',
      tags: [],
      uuid: '',
      version: 1,
      reviewedAt: null,
      createdAt: new Date(),
    } as TrainingModule
    trainingModule2 = {
      blockedBy: [],
      description: 'description2',
      designation: 'designation2',
      tags: [],
      uuid: '',
      version: 1,
      reviewedAt: null,
      createdAt: new Date(),
    } as TrainingModule
  })

  describe(`create`, () => {
    it(`should create new training-module`, async () => {
      await repo.create(trainingModule1)
      expect(mockPersistence.flush).toHaveBeenCalled()
    })
    it(`should throw not create exception `, async () => {
      jest.spyOn(mockPersistence, 'save').mockImplementation(() => {
        throw new Error('')
      })
      try {
        await repo.create(trainingModule1)
      } catch (e) {
        expect(mockPersistence.rollback).toHaveBeenCalled()
        expect(e).toBeInstanceOf(IzyNotCreateException)
      }
    })
  })

  // describe(`retrieve`, () => {})

  describe(`update`, () => {
    it(`should update training-module`, async () => {
      trainingModule1.uuid = '1'
      await repo.update(trainingModule1)
      expect(mockPersistence.flush).toHaveBeenCalled()
    })
    it(`should throw error when not draft`, async () => {
      jest.spyOn(utils, 'isDraftTrainingModule').mockReturnValue(false)
      try {
        await repo.update(trainingModule1)
        expect(true).toBe(false) // force l'echec du test
      } catch (e) {
        expect(mockPersistence.rollback).toHaveBeenCalled()
        expect(e).toBeInstanceOf(IzyNotUpdateException)
      }
    })

    it(`should throw error when persistence throw error`, async () => {
      trainingModule1.uuid = '1'
      jest.spyOn(mockPersistence, 'update').mockImplementation(() => {
        throw new Error()
      })
      try {
        await repo.update(trainingModule1)
      } catch (e) {
        expect(mockPersistence.rollback).toHaveBeenCalled()
        expect(e).toBeInstanceOf(IzyNotUpdateException)
      }
    })
  })

  describe(`remove`, () => {
    it(`should archive training module`, async () => {
      jest
        .spyOn(mockPersistence, 'findOne')
        .mockResolvedValue(Object.assign({}, trainingModule1))
      jest.spyOn(utils, 'isDraftTrainingModule').mockReturnValue(false)

      const message = await repo.remove(trainingModule1.uuid)

      expect(mockPersistence.flush).toHaveBeenCalled()
      expect(message).toBe('Le module a bien été archivé')
    })
    it(`should remove draft training module`, async () => {
      trainingModule1.uuid = '1'
      jest.spyOn(mockPersistence, 'findOne').mockResolvedValue(trainingModule1)
      jest.spyOn(utils, 'isDraftTrainingModule').mockReturnValue(true)

      const message = await repo.remove(trainingModule1.uuid)

      expect(mockPersistence.flush).toHaveBeenCalled()
      expect(trainingModule1.archive).not.toBeDefined()
      expect(message).toBe('Le module a bien été supprimé')
    })

    it(`should throw exception on persistence error`, async () => {
      jest.spyOn(mockPersistence, 'findOne').mockResolvedValue(trainingModule1)
      jest.spyOn(utils, 'isDraftTrainingModule').mockReturnValue(true)
      jest.spyOn(mockPersistence, 'delete').mockImplementation(() => {
        throw new Error()
      })
      try {
        await repo.remove(trainingModule1.uuid)
      } catch (e) {
        expect(mockPersistence.rollback).toHaveBeenCalled()
        expect(e).toBeInstanceOf(IzyNotDeleteException)
      }
    })
  })

  describe(`undraftTrainingModule`, () => {
    it(`should update a draft training module`, async () => {
      jest
        .spyOn(utils, 'isDraftTrainingModule')
        .mockImplementation((r) => (r.reviewedAt === null ? true : false))
      const module = Object.assign({}, trainingModule1)
      trainingModule1.reviewedAt = new Date()
      jest.spyOn(mockPersistence, 'findOne').mockResolvedValue(module)
      await repo.undraftTrainingModule(trainingModule1)
      expect(mockPersistence.flush).toHaveBeenCalled()
    })
    it(`should throw error if module is already a draft `, async () => {
      jest
        .spyOn(utils, 'isDraftTrainingModule')
        .mockImplementation((r) => (r.reviewedAt === null ? true : false))
      trainingModule1.reviewedAt = new Date()
      const module = Object.assign({}, trainingModule1)

      jest.spyOn(mockPersistence, 'findOne').mockResolvedValue(module)

      try {
        await repo.undraftTrainingModule(trainingModule1)
      } catch (e) {
        expect(mockPersistence.rollback).toHaveBeenCalled()
        expect(e).toBeInstanceOf(IzyNotUpdateException)
      }
    })
  })
})
