import { IsAppFirstTimeMiddleware } from './is-app-first-time.middleware'

describe('IsAppFirstTimeMiddleware', () => {
  it('should be defined', () => {
    expect(new IsAppFirstTimeMiddleware()).toBeDefined()
  })
})
