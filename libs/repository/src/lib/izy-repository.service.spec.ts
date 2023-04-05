import { TestBed } from '@angular/core/testing';

import { IzyRepositoryService } from './izy-repository.service';

describe('IzyRepositoryService', () => {
  let service: IzyRepositoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IzyRepositoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
