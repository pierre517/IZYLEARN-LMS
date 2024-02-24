import { Accounts, Profile } from '@izylearn/shared/models'
import { Injectable } from '@nestjs/common'
import { AccountsRepositoryService } from '../accounts/accounts-repository.service'
import { ProfilesRepositoryService } from './profiles-repository.service'

@Injectable()
export class DispatchService {
  constructor(
    private readonly accountsRepositoryService: AccountsRepositoryService,
    private readonly profilesRepositoryService: ProfilesRepositoryService
  ) {}

  async dispatchProfile(uuid: string): Promise<boolean> {
    this.profilesRepositoryService
      .findProfile(uuid)
      .then(async (profile: Profile) => {
        const accounts =
          (await this.accountsRepositoryService.findAccount()) as Accounts
        accounts.forEach((account) => {
          account.profiles = account.profiles.map((p) =>
            p.uuid !== profile.uuid ? p : profile
          )
        })
        this.accountsRepositoryService.updateAccounts(accounts)
      })

    return Promise.resolve(true)
  }
}
