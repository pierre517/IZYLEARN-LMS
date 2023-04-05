import { TestBed } from '@angular/core/testing';

import { ReviewingRepositoryService } from './reviewing-repository.service';

describe('ReviewingRepositoryService', () => {
  let service: ReviewingRepositoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReviewingRepositoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
