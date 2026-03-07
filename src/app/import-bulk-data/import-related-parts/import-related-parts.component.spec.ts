import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportRelatedPartsComponent } from './import-related-parts.component';

describe('ImportRelatedPartsComponent', () => {
  let component: ImportRelatedPartsComponent;
  let fixture: ComponentFixture<ImportRelatedPartsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImportRelatedPartsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImportRelatedPartsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
