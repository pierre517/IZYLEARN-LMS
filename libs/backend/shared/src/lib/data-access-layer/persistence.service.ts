import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { v4 as uuid } from 'uuid'
import { environment } from '../../../environments/environment'
import {
  Criterias,
  Persistable,
  PersistenceException,
  Repository,
} from './repository.interface'

interface Bufferable<T> {
  delete: boolean
  entity: T
}
export class PersistenceService<T = Persistable> implements Repository<T> {
  private PATH = environment.datasPath

  private _datas: T[] = []

  private buffer: Bufferable<T>[] = []

  public get datas(): T[] {
    return this._datas
  }

  public constructor(private filename: string) {
    this.init()
    this.load()
  }

  findOne(id: string): Promise<T> {
    const element = this._datas.find((data: any) => data.uuid === id)
    if (!element) throw new PersistenceException('NOT_FIND')

    return Promise.resolve(element)
  }
  findAll(): Promise<T[]> {
    return Promise.resolve(this._datas)
  }

  findBy(criteria: Criterias): Promise<T[]> {
    return Promise.resolve(
      this._datas.filter((element) => {
        return Object.keys(criteria).every(
          (key) => element[key] === criteria[key]
        )
      })
    )
  }
  save(entity: T & object): Promise<T> {
    if (
      'uuid' in entity &&
      entity['uuid'] !== undefined &&
      entity['uuid'] !== ''
    ) {
      throw new PersistenceException('NOT_SAVED')
    } else {
      entity['uuid'] = uuid()
    }

    this.buffer.push({ entity, delete: false })
    return Promise.resolve(entity)
  }
  saveAll(entities: (T & object)[]): Promise<T[]> {
    entities.forEach((entity) => {
      this.save(entity)
    })

    return Promise.resolve(entities)
  }

  update(entity: T & object): Promise<T> {
    const finded = this._datas.find(
      (data: any) => data.uuid === (entity as any).uuid
    )
    if (!finded) throw new PersistenceException('NOT_UPDATED')

    this.buffer.push({ entity, delete: false })

    return Promise.resolve(entity)
  }
  updateAll(entities: (T & object)[]): Promise<T[]> {
    entities.forEach((entity) => {
      this.update(entity)
    })

    return Promise.resolve(entities)
  }
  delete(id: string): Promise<boolean> {
    const entity = this._datas.find((data: any) => data.uuid === id)
    if (!entity) throw new PersistenceException('NOT_REMOVE')

    this.buffer.push({ entity, delete: true })
    return Promise.resolve(true)
  }
  deleteAll(
    ids: string[]
  ): Promise<{ deletedCount: number; notDeletedIds: string[] }> {
    const notDeletedIds: string[] = []
    let deletedCount = 0
    ids.forEach((id) => {
      try {
        this.delete(id)
        deletedCount++
      } catch (e) {
        notDeletedIds.push(id)
      }
    })
    return Promise.resolve({ deletedCount, notDeletedIds })
  }

  private init() {
    if (!existsSync(this.PATH)) {
      mkdirSync(this.PATH)
    }

    if (!existsSync(this.PATH + this.filename + '.json')) {
      writeFileSync(this.PATH + this.filename + '.json', JSON.stringify([]), {
        encoding: 'utf8',
      })
    }
  }

  private load() {
    this._datas = JSON.parse(
      readFileSync(this.PATH + this.filename + '.json', {
        encoding: 'utf8',
      })
    )
    this._datas = this._datas.map((data: any) => this.convertDate(data))
  }

  private isJSON(data: any) {
    try {
      JSON.stringify(data)
      return true
    } catch (e) {
      return false
    }
  }

  private convertDate(data: any) {
    Object.keys(data).forEach((key) => {
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z$/.test(data[key])) {
        data[key] = new Date(data[key])
      }
      if (data[key] === 'object' && this.isJSON(data[key])) {
        data[key] = this.convertDate(data[key])
      }
    })
    return data
  }

  public persist() {
    writeFileSync(
      this.PATH + this.filename + '.json',
      JSON.stringify(this._datas),
      {
        encoding: 'utf8',
      }
    )
  }

  public flush() {
    this.buffer.forEach((element) => {
      const entity = element.entity as T & object
      if ('uuid' in entity && entity['uuid'] !== undefined) {
        const index = this._datas.findIndex(
          (data: any) => data.uuid === entity['uuid']
        )
        if (index !== -1) {
          this._datas.splice(index, 1)
        }
      }
    })
    this._datas = this._datas.concat(
      this.buffer.flatMap((element) => (element.delete ? [] : element.entity))
    )

    this.buffer = []
    this.persist()
  }
  public rollback() {
    this.buffer = []
  }
}
