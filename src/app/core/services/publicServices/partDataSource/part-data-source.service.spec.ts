import { TestBed } from '@angular/core/testing';

import { PartDataSourceService } from './part-data-source.service';

describe('PartDataSourceService', () => {
  let service: PartDataSourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PartDataSourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
