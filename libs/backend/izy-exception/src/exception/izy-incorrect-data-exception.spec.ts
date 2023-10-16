import { IzyIncorrectDataException } from './izy-incorrect-data-exception'

describe('IzyIncorrectDataException', () => {
  it('should be defined', () => {
    expect(new IzyIncorrectDataException()).toBeDefined()
  })
})
