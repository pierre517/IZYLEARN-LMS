import { TestBed } from '@angular/core/testing'

import { NotifToastInterceptor } from './notif-toast.interceptor'

describe('NotifToastInterceptor', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [NotifToastInterceptor],
    })
  )

  it('should be created', () => {
    const interceptor: NotifToastInterceptor = TestBed.inject(
      NotifToastInterceptor
    )
    expect(interceptor).toBeTruthy()
  })
})
