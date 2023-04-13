import { v4 as uuid } from 'uuid'

export interface Profile {
  uuid: string
  designation: string
  features: Feature[]
  color: string
}
export declare type Profiles = Profile[]

export interface Feature {
  uuid: string
  tag: string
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
