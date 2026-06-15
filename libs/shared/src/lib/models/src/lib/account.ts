import { v4 as uuid } from 'uuid'
import { Profile } from './profiles'

export interface Account {
  uuid: string
  username: string
  email: string
  profiles: Profile[]
  creation: Date
  isActive: boolean
  anonymous?: boolean
  avatar: Avatar
}

export interface Avatar {
  values: number[]
  binarie: string
  color?: string
}

export interface Role {
  designation: string
}

export type Roles = Role[]

export declare type Accounts = Account[]

export function isAccount(value: Account | Accounts): value is Account {
  const obj = value as Account
  let flag = false
  Object.keys(obj).map((k) => {
    if (k === 'avatar' || k === 'email' || k === 'username' || k === 'profiles') flag = true
  })
  return flag
}

export function isAccounts(value: Account | Accounts): value is Accounts {
  let flag = false
  const list = value as Accounts
  if (list.length === undefined) return false

  if (list.length > 0) {
    const o = list[0]
    const keys = Object.keys(o)
    keys.map((k) => {
      if (k === 'avatar' || k === 'email' || k === 'username' || k === 'profiles') {
        flag = true
      }
    })
  }
  return flag
}

/**
 * Fonctions de génération de fixtures par défaut
 *
 */

export function createAnonymous(): Account {
  return {
    creation: new Date(),
    email: 'anonymous@q.anon',
    isActive: false,
    profiles: [
      {
        uuid: uuid(),
        color: 'red',
        designation: 'anon',
        features: [],
      },
    ],
    username: 'anonymous',
    uuid: uuid(),
    anonymous: true,
    avatar: {
      values: generateAccountIcon(),
      binarie: '',
      color: '#' + generateAvatarColor(),
    },
  }
}

export function createClearAccount(): Account {
  return {
    creation: new Date(),
    email: '',
    isActive: false,
    profiles: [],
    username: '',
    uuid: '',
    anonymous: false,
    avatar: {
      values: generateAccountIcon(),
      binarie: '',
      color: '#' + generateAvatarColor(),
    },
  }
}
function generateAccountIcon(): number[] {
  const icons: number[] = []
  for (let i = 0; i < 9; i++) {
    icons.push(Math.floor(Math.random() * (9631 - 9622) + 9622))
  }

  return icons
}

function generateAvatarColor(): string {
  return Math.floor(Math.random() * 65535).toString(16) || ''
}

export function getAvatar(): Avatar {
  return {
    values: generateAccountIcon(),
    binarie: '',
    color: '#' + generateAvatarColor(),
  }
}
