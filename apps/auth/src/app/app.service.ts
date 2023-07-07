import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt/dist/jwt.service'

import {
  Account,
  Accounts,
  Candidacy,
  Features,
  generateDefaultFeatures,
  generateDefaultProfiles,
  Profiles,
} from '@izylearn/shared/models'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { environment } from '../environments/environment'
import { AbstractLoggedUser, AbstractUser } from './models'

@Injectable()
export class AppService {
  private SECRET = 'MySecretKey'
  private PATH = environment.datasPath
  private accounts: Accounts = []
  private profiles: Profiles = []
  private features: Features = []
  private users: AbstractLoggedUser[] = []
  constructor(private readonly jwt: JwtService) {
    if (!existsSync(this.PATH)) {
      mkdirSync(this.PATH)
    }
    if (!existsSync(this.PATH + 'users.json')) {
      writeFileSync(this.PATH + 'users.json', JSON.stringify([]), {
        encoding: 'utf8',
      })
    }
  }

  findUser(uuid: string): AbstractLoggedUser {
    return this.users.find((u) => u.uuid === uuid)
  }

  persistUser(user: AbstractUser): boolean {
    const users = JSON.parse(
      readFileSync(this.PATH + 'users.json', { encoding: 'utf8' })
    ) as AbstractUser[]
    if (
      !users.find((u) => u.uuid === user.uuid || u.username === user.username)
    ) {
      users.push(user)
      writeFileSync(this.PATH + 'users.json', JSON.stringify(users), {
        encoding: 'utf8',
      })
      return true
    }
    return false
  }

  removeUsers(uuids: string[]) {
    let users = JSON.parse(
      readFileSync(this.PATH + 'users.json', { encoding: 'utf8' })
    ) as AbstractUser[]
    users = users.filter((u) => {
      let remove = false
      uuids.forEach((uuid) => {
        if (uuid === u.uuid) {
          remove = true
          this.users = this.users.map((l) => {
            if (l.uuid !== uuid) return l
          })
        }
      })
      if (!remove) return u
    })

    writeFileSync(this.PATH + 'users.json', JSON.stringify(users), {
      encoding: 'utf8',
    })
  }

  checkCredentials(account: AbstractUser): AbstractUser | undefined {
    const users = JSON.parse(
      readFileSync(this.PATH + 'users.json', { encoding: 'utf8' })
    ) as AbstractUser[]
    return users.find(
      (a) => a.username === account.username && a.password === account.password
    )
  }

  addLoggedUser(user: AbstractLoggedUser): string {
    this.users.push(user)
    return this.jwt.sign(
      {
        uuid: user.uuid,
        profile_uuid: user.profile_uuid,
      },
      {
        secret: this.SECRET,
        expiresIn: '1h',
      }
    )
  }

  generateTokenForConfirmationMail(candidacy:Candidacy): string{
    return this.jwt.sign(
      {
        uuid: candidacy.uuidAccount,
      },
      {
        secret: this.SECRET,
        expiresIn: '2d',
      }
    )
  }

  /**
   *
   * @param token
   * @returns
   */

  verifyToken(token: string): boolean {
    try {
      this.jwt.verify(token, { secret: this.SECRET, })
      return true
    } catch (err) {
      console.warn("le token n'est pas valide")
      return false
    }
  }

  getPayload(token: string): AbstractLoggedUser | {uuid:string} {
    try {
      return this.jwt.verify(token, {secret: this.SECRET,})
    } catch (err) {
      return undefined
    }
  }

  generateDatas(admin: Account) {
    this.features = generateDefaultFeatures()
    this.profiles = generateDefaultProfiles()
    this.profiles.map((profile) => {
      if (profile.designation === 'administrateur') {
        profile.features = this.features
        admin.profiles.push(profile)
      }
    })
  }

  loadDatas(): boolean {
    try {
      this.accounts = JSON.parse(
        readFileSync(this.PATH + 'accounts.json', { encoding: 'utf8' })
      )
      this.features = JSON.parse(
        readFileSync(this.PATH + 'features.json', { encoding: 'utf8' })
      )
      this.profiles = JSON.parse(
        readFileSync(this.PATH + 'profiles.json', { encoding: 'utf8' })
      )
      return true
    } catch (err) {
      if (err && err.errno === -2) return false
    }
  }

  private persistDatas() {
    if (!existsSync(this.PATH)) {
      mkdirSync(this.PATH)
    }
    if (existsSync(this.PATH + 'accounts.json')) {
      writeFileSync(this.PATH + 'accounts.json', JSON.stringify(this.accounts), {
        encoding: 'utf8',
      })
    }
    if (existsSync(this.PATH + 'profiles.json')) {
      writeFileSync(this.PATH + 'profiles.json', JSON.stringify(this.profiles), {
        encoding: 'utf8',
      })
    }
    if (existsSync(this.PATH + 'features.json')) {
      writeFileSync(this.PATH + 'features.json', JSON.stringify(this.features), {
        encoding: 'utf8',
      })
    }
  }

  generateTokenFroRenewPassword(account: Account): string | undefined {
    const acc = this.accounts.find((a) => a.username === account.username)
    if (acc) {
      return this.jwt.sign(
        {
          username: acc.username,
        },
        {
          secret: this.SECRET,
        }
      )
    } else {
      return undefined
    }
  }

  changePassword(account: Account): boolean {
    let flag = false

    const accounts = this.accounts.map((a) => {
      if (a.username === account.username) {
        a.password = account.password
        flag = true
      }
      return a
    })
    this.accounts = accounts
    this.persistDatas()
    return flag
  }


  createPassword(account: Account): boolean{
    let flag = false
    const listeUser = this.loadUser()
    const user = listeUser.find((u) => u.uuid === account.uuid)
    console.log("user : ",user)
    user.password = account.password
    if(this.updatePersistUser(user)){
      flag=true
    }
    return flag
  }

  loadUser(): AbstractUser[] {
    return JSON.parse(
      readFileSync(this.PATH + 'users.json', { encoding: 'utf8' })
    ) as AbstractUser[]
  }

  updatePersistUser(user: AbstractUser): boolean {
    const users = JSON.parse(
      readFileSync(this.PATH + 'users.json', { encoding: 'utf8' })
    ) as AbstractUser[]
    if (
      users.find((u) => u.uuid === user.uuid || u.username === user.username)
    ) {
      users.push(user)
      writeFileSync(this.PATH + 'users.json', JSON.stringify(users), {
        encoding: 'utf8',
      })
      return true
    }
    return false
  }

  getProfiles(username: string): Profiles | undefined {
    const profiles = this.accounts.flatMap((acc) =>
      acc.username === username ? acc.profiles : undefined
    )
    return profiles && profiles.length > 0 ? profiles : undefined
  }
}
