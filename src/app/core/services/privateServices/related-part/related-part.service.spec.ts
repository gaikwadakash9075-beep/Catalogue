import { TestBed } from '@angular/core/testing';

import { RelatedPartService } from './related-part.service';

describe('RelatedPartService', () => {
  let service: RelatedPartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RelatedPartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
