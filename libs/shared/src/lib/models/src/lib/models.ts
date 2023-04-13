import { v4 as uuid } from 'uuid'
import { Feature, Features, Profile, Profiles } from './accounts'

export interface LoggedUser {
  uuid: string
  username: string
  email: string
  profile: Profile
  avatar: Avatar
  jwt?: string
}

export function isLoggedUser(value: LoggedUser): value is LoggedUser {
  return (
    value.avatar !== undefined &&
    value.username !== undefined &&
    value.email !== undefined
  )
}

/**
 * ACCOUNTS
 */

export interface Account {
  uuid: string
  username: string
  password: string
  email: string
  profiles: Profile[]
  creation: Date
  isActive: boolean
  anonymous?: boolean
  avatar: Avatar
}
export declare type Accounts = Account[]

export function isAccount(value: Account | Accounts): value is Account {
  const obj = value as Account
  let flag = false
  Object.keys(obj).map((k) => {
    if (k === ('avatar' || 'email' || 'username' || 'profiles')) flag = true

    console.log(flag)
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
      if (k === ('avatar' || 'email' || 'username' || 'profiles')) {
        flag = true
      }
    })
  }
  return flag
}

/**
 * PROFILES
 */

export function isProfile(value: Profile | Profiles): value is Profile {
  const obj = value as Profile
  let flag = false
  Object.keys(obj).map((k) => {
    if (k === ('designation' || 'features' || 'color')) flag = true
  })
  return flag
}

export function isProfiles(value: Profile | Profiles): value is Profiles {
  let flag = false
  const list = value as Profiles
  if (list.length === undefined) return false

  if (list.length > 0) {
    Object.keys(list[0]).map((k) => {
      if (k === ('designation' || 'features' || 'color')) flag = true
    })
  }
  return flag
}

/**
 * FEATURES
 */
export function isFeature(value: Feature | Features): value is Feature {
  const obj = value as Feature
  let flag = false
  Object.keys(obj).map((k) => {
    if (k === ('designation' || 'version' || 'description')) flag = true
  })
  return flag
}

export function isFeatures(value: Feature | Features): value is Features {
  let flag = false
  const list = value as Features
  if (list.length === undefined) return false

  if (list.length > 0) {
    Object.keys(list[0]).map((k) => {
      if (k === ('designation' || 'version' || 'description')) flag = true
    })
  }
  return flag
}

export class AllFeatures {
  static ADMINISTRATE =
    getFeatureFromLS("administration de l'application")?.uuid || uuid()
  static CREATE_ACCOUNT = getFeatureFromLS('creation de compte')?.uuid || uuid()
  static EDITING_PROFILE =
    getFeatureFromLS('administrer les profils')?.uuid || uuid()
  static MANAGE_FORMATION_PATH =
    getFeatureFromLS('administrer les parcours de formation')?.uuid || uuid()
}

function getFeatureFromLS(designation: string): Feature | undefined {
  return undefined
}
export function getFeature(uuid: string): Feature {
  switch (uuid) {
    case AllFeatures.ADMINISTRATE:
      return {
        uuid,
        tag: '',
        designation: "administration de l'application",
        description:
          "permet de configurer l'application IZYLEARN. C'est la fonctionnalité du super administrateur (celui créé au moment de la première configuration de l'application)",
      }
    case AllFeatures.CREATE_ACCOUNT:
      return {
        uuid,
        tag: '',
        designation: 'creation de compte',
        description:
          'Permet de creer des nouveaux comptes et de leurs affecter des rôles. Attention seul le super admin peut ajouter des comptes administrateurs',
      }
    case AllFeatures.EDITING_PROFILE:
      return {
        uuid,
        tag: '',
        designation: 'administrer les profils',
        description:
          "permet la création des profils , leurs suppression (sauf les profils administrateur et relecteurs) et l'affectation des fonctionnalités a ceux-ci (sauf la fonctionnalité d'administration)",
      }
    case AllFeatures.MANAGE_FORMATION_PATH:
      return {
        uuid,
        tag: '',
        designation: 'administrer les parcours de formation',
        description:
          "L'administration des parcours de formation donne la possibilité de créer les parcours, affecter des apprenants et des formateurs, de les déclencher...",
      }
    default:
      return {
        tag: '',
        designation: '',
        uuid: '',
        description: '',
      }
  }
}

export function getFeatures(): Features {
  return [
    getFeature(AllFeatures.ADMINISTRATE),
    getFeature(AllFeatures.CREATE_ACCOUNT),
    getFeature(AllFeatures.EDITING_PROFILE),
    getFeature(AllFeatures.MANAGE_FORMATION_PATH),
  ]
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
    password: 'anonymous',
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
    password: '',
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

/**
 * AVATAR
 */
export interface Avatar {
  values: number[]
  binarie: string
  color?: string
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

export class DefaultProfile {
  public static ADMINISTRATOR =
    getDefaultProfileFromLS('administrateur')?.uuid || uuid()
  public static TRAINEE = getDefaultProfileFromLS('apprenant')?.uuid || uuid()
  public static TRAINER = getDefaultProfileFromLS('formateur')?.uuid || uuid()
  public static REVIEWER = getDefaultProfileFromLS('relecteur')?.uuid || uuid()
  public static ANONYMOUS = getDefaultProfileFromLS('anonymous')?.uuid || uuid()
}

function getDefaultProfileFromLS(designation: string): Profile | undefined {
  return undefined
}

export function getProfile(uuid: string): Profile {
  switch (uuid) {
    case DefaultProfile.ADMINISTRATOR:
      return {
        designation: 'administrateur',
        features: [],
        uuid,
        color: 'red',
      }
    case DefaultProfile.TRAINEE:
      return {
        designation: 'apprenant',
        features: [],
        uuid,
        color: 'blue',
      }
    case DefaultProfile.TRAINER:
      return {
        designation: 'formateur',
        features: [],
        uuid,
        color: 'green',
      }
    case DefaultProfile.REVIEWER:
      return {
        designation: 'relecteur',
        features: [],
        uuid,
        color: 'yellow',
      }
    case DefaultProfile.ANONYMOUS:
      return {
        uuid,
        designation: 'anonymous',
        features: [],
        color: '',
      }
    default:
      return {
        uuid,
        designation: '',
        features: [],
        color: '',
      }
  }
}

export function getProfiles(): Profiles {
  return [
    getProfile(DefaultProfile.ADMINISTRATOR),
    getProfile(DefaultProfile.TRAINEE),
    getProfile(DefaultProfile.TRAINER),
    getProfile(DefaultProfile.REVIEWER),
  ]
}

/**
 * MODULES
 */

export interface TrainingModule {
  uuid: string
  designation: string
  description: string
  version: number
  duration?: number
  createdAt?: Date
  reviewedAt?: Date
  blockedBy: TrainingModules
  tags: string[]
  skills?: string[] // doit devenir une entité
  aims?: string
  means?: string
  qualifications?: string
}

export declare type TrainingModules = TrainingModule[]
