import { TestBed } from '@angular/core/testing';

import { CrossReferanceService } from './cross-referance.service';

describe('CrossReferanceService', () => {
  let service: CrossReferanceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrossReferanceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
