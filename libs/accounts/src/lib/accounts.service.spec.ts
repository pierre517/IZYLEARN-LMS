import { TestBed } from '@angular/core/testing'

import { AccountsService } from './accounts.service'

describe('AccountsService', () => {
  let service: AccountsService

  beforeEach(() => {
    TestBed.configureTestingModule({})
    service = TestBed.inject(AccountsService)
  })

  it('should be created', () => {
    expect(service).toBeTruthy()
  })

  it(' no accounts are loaded', () => {
    expect(service.accounts.length).toEqual(0)
  })
})
