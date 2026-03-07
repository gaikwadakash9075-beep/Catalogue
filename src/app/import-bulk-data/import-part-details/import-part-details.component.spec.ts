import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportPartDetailsComponent } from './import-part-details.component';

describe('ImportPartDetailsComponent', () => {
  let component: ImportPartDetailsComponent;
  let fixture: ComponentFixture<ImportPartDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImportPartDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImportPartDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
