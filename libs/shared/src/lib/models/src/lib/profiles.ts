import { v4 as uuid } from 'uuid'

export interface Profile {
  uuid: string
  designation: string
  features: Feature[]
  color: string
  favorite?: boolean
}
export declare type Profiles = Profile[]

export declare type ApplicationFeature =
  | 'MANAGE_APPLICATION'
  | 'MANAGE_ACCOUNTS'
  | 'MANAGE_PROFILES'
  | 'MANAGE_PATHS'

export interface Feature {
  uuid: string
  tag: ApplicationFeature
  designation: string
  version?: Version
  description: string
}
export interface Version {
  uuid: string
  actual: string
}
export declare type Features = Feature[]

export function generateDefaultProfiles(): Profiles {
  return [
    {
      designation: 'administrateur',
      features: [],
      uuid: uuid(),
      color: 'red',
    },
    {
      designation: 'formateur',
      features: [],
      uuid: uuid(),
      color: 'green',
    },
    {
      designation: 'apprenant',
      features: [],
      uuid: uuid(),
      color: 'blue',
    },
    {
      designation: 'relecteur',
      features: [],
      uuid: uuid(),
      color: 'yellow',
    },
  ]
}

export function generateDefaultFeatures(): Features {
  return [
    {
      uuid: uuid(),
      tag: 'MANAGE_APPLICATION',
      designation: "administration de l'application",
      description:
        "permet de configurer l'application IZYLEARN. C'est la fonctionnalité du super administrateur (celui créé au moment de la première configuration de l'application)",
    },
    {
      uuid: uuid(),
      tag: 'MANAGE_ACCOUNTS',
      designation: 'administrer les comptes utilisateurs',
      description:
        'Permet de creer des nouveaux comptes et de leurs affecter des rôles. Attention seul le super admin peut ajouter des comptes administrateurs',
    },
    {
      uuid: uuid(),
      tag: 'MANAGE_PROFILES',
      designation: 'administrer les profils',
      description:
        "permet la création des profils , leurs suppression (sauf les profils administrateur et relecteurs) et l'affectation des fonctionnalités a ceux-ci (sauf la fonctionnalité d'administration)",
    },
    {
      uuid: uuid(),
      tag: 'MANAGE_PATHS',
      designation: 'administrer les parcours de formation',
      description:
        "L'administration des parcours de formation donne la possibilité de créer les parcours, affecter des apprenants et des formateurs, de les déclencher...",
    },
  ]
}

export function isProfile(value: Profile | Profiles): value is Profile {
  const obj = value as Profile
  let flag = false
  Object.keys(obj).map((k) => {
    if (k === 'designation' || k === 'features' || k === 'color') flag = true
  })
  return flag
}

export function isFavoriteProfile(value: Profile): value is Profile {
  return Object.keys(value).find((k) => k === 'favorite')
    ? true
    : false && value.favorite
}

export function isProfiles(value: Profile | Profiles): value is Profiles {
  let flag = false
  const list = value as Profiles
  if (list.length === undefined) return false

  if (list.length > 0) {
    Object.keys(list[0]).map((k) => {
      if (k === 'designation' || k === 'features' || k === 'color') flag = true
    })
  }
  return flag
}

export function isFeature(value: Feature | Features): value is Feature {
  const obj = value as Feature
  let flag = false
  Object.keys(obj).map((k) => {
    if (k === 'designation' || k === 'version' || k === 'description') flag = true
  })
  return flag
}

export function isFeatures(value: Feature | Features): value is Features {
  let flag = false
  const list = value as Features
  if (list.length === undefined) return false

  if (list.length > 0) {
    Object.keys(list[0]).map((k) => {
      if (k === 'designation' || k === 'version' || k === 'description') flag = true
    })
  }
  return flag
}
