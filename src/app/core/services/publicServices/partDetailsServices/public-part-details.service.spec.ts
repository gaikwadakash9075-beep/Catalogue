import { TestBed } from '@angular/core/testing';

import { PublicPartDetailsService } from './public-part-details.service';

describe('PublicPartDetailsService', () => {
  let service: PublicPartDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PublicPartDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
