import { TestBed } from '@angular/core/testing';

import { PagesAccountLoggedGuard } from './pages-account-logged.guard';

describe('PagesAccountLoggedGuard', () => {
  let guard: PagesAccountLoggedGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(PagesAccountLoggedGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
