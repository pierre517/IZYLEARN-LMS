import { IzyForbiddenException } from './izy-forbidden-exception'

describe('IzyForbiddenException', () => {
  it('should be defined', () => {
    expect(new IzyForbiddenException()).toBeDefined()
  })
})
