import { Avatar } from './account'
import { Profile } from './profiles'

/**
 * utilisateur de l'application (c'est a dire le compte actif)
 */
export interface AbstractUser {
  accountUuid: string
  username: string
  password: string
}

/**
 * Utilisateur actuellement connecté
 */
export interface AbstractLoggedUser extends AbstractUser {
  profile_uuid: string
  features: string[]
}

/**
 * le profil utilisateur (pour l'interface utilisateur)
 */
export interface UserProfile {
  uuid: string
  username: string
  email: string
  profile: Profile
  avatar: Avatar
}

export function isAbstractUser(value: any): value is AbstractUser {
  const obj = value as AbstractUser
  let flag = false
  Object.keys(obj).map((k) => {
    if (k === 'uuid' || k === 'password' || k === 'username') flag = true
  })
  return flag
}
