import { TestBed } from '@angular/core/testing';

import { EquipmentSearchService } from './equipment-search.service';

describe('EquipmentSearchService', () => {
  let service: EquipmentSearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EquipmentSearchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
