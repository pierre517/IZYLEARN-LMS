import { Avatar, Profile } from '@izylearn/shared/models'

export interface AbstractUser {
  uuid: string
  username: string
  password: string
}

export interface AbstractLoggedUser extends AbstractUser {
  profile_uuid: string
  features: string[]
}

export interface UserProfile {
  uuid: string
  username: string
  email: string
  profile: Profile
  avatar: Avatar
}
