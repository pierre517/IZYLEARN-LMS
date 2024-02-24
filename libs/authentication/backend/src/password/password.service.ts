import { PersistenceService } from '@izylearn/backend/shared'
import { AbstractUser } from '@izylearn/shared/models'
import { Inject, Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt/dist/jwt.service'
import { environment } from '../lib/environments/environment'

@Injectable()
export class PasswordService {
  private SECRET = environment.tokens.find((t) => t.name === 'PASSWORD').secret
  constructor(
    @Inject('USER_REPOSITORY')
    private readonly userPersistence: PersistenceService<AbstractUser>,
    private readonly jwt: JwtService
  ) {}

  /**
   * Le mot de passe n'est créé que si il n'existe pas déjà.
   * Un compte nouvellement créé ne possède pas de mot de passe.
   * L'utilisateur va devoir le créer
   * @param user
   * @returns
   */
  async createPassword(user: AbstractUser): Promise<boolean> {
    const updatedUser = (
      await this.userPersistence.findBy({
        accountUuid: user.accountUuid,
      })
    )[0]
    if (updatedUser.password) return Promise.reject()
    updatedUser.password = user.password
    try {
      this.userPersistence.update(updatedUser)
      this.userPersistence.flush()
      return Promise.resolve(true)
    } catch (e) {
      this.userPersistence.rollback()
      return Promise.reject()
    }
  }

  async generateTokenFroRenewPassword(user: AbstractUser): Promise<string> {
    const users = await this.userPersistence.findBy({
      accountUuid: user.accountUuid,
    })
    if (users.length === 1) {
      user = users[0]
      const token = this.jwt.sign(
        {
          uuid: user.accountUuid,
          username: user.username,
        },
        {
          secret: this.SECRET,
        }
      )
      return Promise.resolve(token)
    } else {
      return Promise.reject()
    }
  }

  /**
   * Verification de régération de mot de passe
   * @param token
   */
  verifyToken(token: string): boolean {
    return this.jwt.verify(token, {
      secret: this.SECRET,
    })
      ? true
      : false
  }

  async changePassword(user: AbstractUser): Promise<boolean> {
    const users = await this.userPersistence.findBy({
      accountUuid: user.accountUuid,
    })
    if (users.length === 1) {
      user['uuid'] = users[0]['uuid']
      try {
        this.userPersistence.update(user)
        this.userPersistence.flush()
        return true
      } catch (e) {
        this.userPersistence.rollback()
        return false
      }
    }
    return false
  }
}
