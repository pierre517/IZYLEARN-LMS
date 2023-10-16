import { IzyNotFoundException } from './izy-not-found-exception'

describe('IzyNotFoundException', () => {
  it('should be defined', () => {
    expect(new IzyNotFoundException()).toBeDefined()
  })
})
