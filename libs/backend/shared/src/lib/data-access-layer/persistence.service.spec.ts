import { Account, createClearAccount } from '@izylearn/shared/models'
import { Test, TestingModule } from '@nestjs/testing'
import { existsSync, readFileSync, rmSync, writeFileSync } from 'fs'
import { environment } from '../../../environments/environment'
import { PersistenceService } from './persistence.service'
import { PersistenceException } from './repository.interface'

describe('PersistenceService', () => {
  let service: PersistenceService<Account>

  let account1: Account, account2: Account

  const file = environment.datasPath + 'toto.json'

  const getJSONFromFile = (): Account[] => {
    return JSON.parse(readFileSync(file, 'utf8'))
  }

  beforeEach(async () => {
    if (existsSync(file)) rmSync(file)
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: PersistenceService,
          useValue: new PersistenceService<Account>('toto'),
        },
      ],
    }).compile()

    service = module.get<PersistenceService<Account>>(PersistenceService)
    account1 = createClearAccount()
    account2 = createClearAccount()
  })

  it('should be initialized and file created', () => {
    expect(service).toBeDefined()
    expect(existsSync(file)).toBe(true)
  })

  it(`should init with empty array`, async () => {
    const result = await service.findAll()

    expect(result).toEqual([])
  })

  it(`should init with array of accounts`, async () => {
    writeFileSync(file, JSON.stringify([account1, account2]))
    const m = await Test.createTestingModule({
      providers: [
        {
          provide: PersistenceService,
          useValue: new PersistenceService<Account>('toto'),
        },
      ],
    }).compile()

    const s = m.get<PersistenceService>(PersistenceService)

    const result = await s.findAll()

    expect(result).toEqual([account1, account2])
  })

  it(`should persist in file`, async () => {
    const datas = getJSONFromFile()
    expect(datas).toEqual([])
    await service.save(account1)
    service.flush()
    const result = getJSONFromFile() as Account[]

    expect(result[0].uuid).toEqual(account1.uuid)
  })

  it(`should persist and find`, async () => {
    await service.save(account1)
    service.flush()
    const result = await service.findOne(account1.uuid)

    expect(result).toEqual(account1)
  })

  it(`should throw error when entity is already in database`, async () => {
    await service.save(account1)
    service.flush()
    expect(() => service.save(account1)).toThrowError(PersistenceException)
  })

  it(`should persist and find all`, async () => {
    await service.saveAll([account1, account2])
    service.flush()
    const result = await service.findAll()

    expect(result).toEqual([account1, account2])
  })

  it(`should throw error when some of the entities are already in database`, async () => {
    await service.saveAll([account1])
    service.flush()
    expect(() => service.saveAll([account1, account2])).toThrowError(
      PersistenceException
    )
  })

  it(`should persist and update`, async () => {
    await service.save(account1)
    service.flush()
    account1.username = 'toto'
    const result = await service.update(account1)
    expect(result.username).toEqual(account1.username)
  })

  it(`should throw error on update when entity is not in database`, async () => {
    expect(() => service.update(account1)).toThrowError(PersistenceException)
  })

  it(`should persist and delete`, async () => {
    await service.save(account1)
    service.flush()
    const isRemoved = await service.delete(account1.uuid)
    expect(isRemoved).toEqual(true)
    expect(getJSONFromFile()[0].uuid).toEqual(account1.uuid)
    service.flush()
    expect(getJSONFromFile()).toEqual([])
  })

  it(`should throw error on delete when entity is not in database`, async () => {
    expect(() => service.delete(account1.uuid)).toThrowError(
      PersistenceException
    )
  })

  it(`should persist and delete all`, async () => {
    const account3 = createClearAccount()
    await service.saveAll([account1, account2, account3])
    service.flush()
    await service.delete(account1.uuid)
    service.flush()
    const rmInfos = await service.deleteAll([
      account1.uuid,
      account2.uuid,
      account3.uuid,
    ])

    expect(rmInfos.deletedCount).toEqual(2)
    expect(rmInfos.notDeletedIds).toEqual([account1.uuid])
    service.flush()
    expect(getJSONFromFile().length).toEqual(0)
  })

  it('should return datas with one criteria ', async () => {
    const account3 = createClearAccount()
    account1.username = 'XXXX'
    account2.username = 'YYYY'
    await service.saveAll([account1, account2, account3])
    service.flush()
    const result = await service.findBy({ username: 'XXXX' })
    expect(result).toEqual([account1])
  })

  it('should return datas with multiples criterias ', async () => {
    const account3 = createClearAccount()
    account1.username = 'XXXX'
    account2.username = 'YYYY'
    account3.username = 'XXXX'
    account3.isActive = true
    await service.saveAll([account1, account2, account3])
    service.flush()
    const result = await service.findBy({ username: 'XXXX', isActive: false })
    expect(result).toEqual([account1])
  })
})
