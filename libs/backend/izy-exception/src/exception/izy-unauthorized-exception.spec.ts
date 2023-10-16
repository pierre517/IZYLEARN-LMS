import { IzyUnauthorizedException } from './izy-unauthorized-exception'

describe('IzyUnauthorizedException', () => {
  it('should be defined', () => {
    expect(new IzyUnauthorizedException()).toBeDefined()
  })
})
