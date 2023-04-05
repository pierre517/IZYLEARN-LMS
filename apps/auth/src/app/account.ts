export class AbstractAccount {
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
export interface Profile {
  uuid: string
  designation: string
  color: string
}
export declare type Profiles = Profile[]

export class Account extends AbstractAccount {
  password: string
}

export class LoggedAccount {
  uuid: string
  username: string
  email: string
  avatar: Avatar
  profile: Profile
  jwt: string
}

export class Role {
  designation: string
}

export type Roles = Role[]
