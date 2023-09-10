import { TestBed } from '@angular/core/testing';

import { ReviewInterceptor } from './review.interceptor';

describe('ReviewInterceptor', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [
      ReviewInterceptor
      ]
  }));

  it('should be created', () => {
    const interceptor: ReviewInterceptor = TestBed.inject(ReviewInterceptor);
    expect(interceptor).toBeTruthy();
  });
});
