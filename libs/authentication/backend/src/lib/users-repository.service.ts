import { PersistenceService } from '@izylearn/backend/shared'
import {
  AbstractLoggedUser,
  AbstractUser,
  isAbstractUser,
  UserProfile,
} from '@izylearn/shared/models'
import { Inject, Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt/dist/jwt.service'
import { environment } from './environments/environment'

@Injectable()
export class UsersRepositoryService {
  constructor(
    @Inject('USER_REPOSITORY')
    private readonly userPersistence: PersistenceService<AbstractUser>,
    @Inject('LOGGED_REPOSITORY')
    private readonly loggedPersistence: PersistenceService<AbstractLoggedUser>,
    private readonly jwt: JwtService
  ) {}

  async createUser(user: AbstractUser): Promise<boolean> {
    try {
      this.userPersistence.save(user)
      this.userPersistence.flush()
      return Promise.resolve(true)
    } catch (e) {
      this.userPersistence.rollback()
      return Promise.reject()
    }
  }

  async removeUser(uuid: string): Promise<boolean> {
    try {
      this.userPersistence.delete(uuid)
      this.userPersistence.flush()
      return Promise.resolve(true)
    } catch (e) {
      this.userPersistence.rollback()
      return Promise.reject()
    }
  }

  async removeUsers(uuids: string[]): Promise<boolean> {
    try {
      const accountUuids = {
        users: (await this.userPersistence.findAll())
          .filter((au) => uuids.find((uuid) => uuid === au.accountUuid))
          .map((u) => u['uuid']),
        logged: (await this.loggedPersistence.findAll())
          .filter((au) => uuids.find((uuid) => uuid === au.accountUuid))
          .map((u) => u['uuid']),
      }
      this.userPersistence.deleteAll(accountUuids.users)
      this.loggedPersistence.deleteAll(accountUuids.logged)
      this.userPersistence.flush()
      this.loggedPersistence.flush()
      return Promise.resolve(true)
    } catch (e) {
      this.userPersistence.rollback()
      this.loggedPersistence.rollback()
      return Promise.reject()
    }
  }

  async signin(credentials: { username: string; password: string }): Promise<{
    uuid: string
    jwt: string
  }> {
    if (
      !credentials.password ||
      !credentials.username ||
      credentials.password === '' ||
      credentials.username === ''
    )
      return Promise.reject()
    const user = (await this.userPersistence.findBy(credentials))[0]
    if (user && isAbstractUser(user)) {
      const jwt = this.jwt.sign(user.accountUuid, {
        secret: environment.tokens.find((t) => t.name === 'LOGIN').secret,
      })
      return Promise.resolve({
        uuid: user.accountUuid,
        jwt,
      })
    } else {
      return Promise.reject()
    }
  }

  async login(user: UserProfile): Promise<{
    jwt: string
    userProfile: UserProfile
  }> {
    const loggedUser = {
      accountUuid: user.uuid,
      password: '',
      username: user.username,
      profile_uuid: user.profile.uuid,
      features: user.profile.features.map((f) => f.uuid),
    } as AbstractLoggedUser
    try {
      await this.loggedPersistence.save(loggedUser)
      this.loggedPersistence.flush()
      const jwt = this.jwt.sign(
        {
          uuid: loggedUser.accountUuid,
          p_uuid: loggedUser.profile_uuid,
          features: loggedUser.features,
        },
        {
          secret: 'for jwt authentication',
        }
      )
      return Promise.resolve({
        userProfile: user,
        jwt,
      })
    } catch (e) {
      this.loggedPersistence.rollback()
      return Promise.reject()
    }
  }
}
