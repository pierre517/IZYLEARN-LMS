import { v4 as uuid } from 'uuid'
import { Avatar } from './account'
import { Feature, Features, Profile, Profiles } from './profiles'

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
  email: string
  profiles: Profile[]
  creation: Date
  isActive: boolean
  anonymous?: boolean
  avatar: Avatar
}

/**
 * Utilisée dans le front à remplacer par @ApplicationFeature dans les profiles
 */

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
        tag: 'MANAGE_APPLICATION',
        designation: "administration de l'application",
        description:
          "permet de configurer l'application IZYLEARN. C'est la fonctionnalité du super administrateur (celui créé au moment de la première configuration de l'application)",
      }
    case AllFeatures.CREATE_ACCOUNT:
      return {
        uuid,
        tag: 'MANAGE_ACCOUNTS',
        designation: 'creation de compte',
        description:
          'Permet de creer des nouveaux comptes et de leurs affecter des rôles. Attention seul le super admin peut ajouter des comptes administrateurs',
      }
    case AllFeatures.EDITING_PROFILE:
      return {
        uuid,
        tag: 'MANAGE_PROFILES',
        designation: 'administrer les profils',
        description:
          "permet la création des profils , leurs suppression (sauf les profils administrateur et relecteurs) et l'affectation des fonctionnalités a ceux-ci (sauf la fonctionnalité d'administration)",
      }
    case AllFeatures.MANAGE_FORMATION_PATH:
      return {
        uuid,
        tag: 'MANAGE_PATHS',
        designation: 'administrer les parcours de formation',
        description:
          "L'administration des parcours de formation donne la possibilité de créer les parcours, affecter des apprenants et des formateurs, de les déclencher...",
      }
    default:
      return {
        uuid,
        tag: 'MANAGE_PATHS',
        designation: 'administrer les parcours de formation',
        description:
          "L'administration des parcours de formation donne la possibilité de créer les parcours, affecter des apprenants et des formateurs, de les déclencher...",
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
