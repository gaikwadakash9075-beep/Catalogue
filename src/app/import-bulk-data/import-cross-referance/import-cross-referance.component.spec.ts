import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportCrossReferanceComponent } from './import-cross-referance.component';

describe('ImportCrossReferanceComponent', () => {
  let component: ImportCrossReferanceComponent;
  let fixture: ComponentFixture<ImportCrossReferanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImportCrossReferanceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImportCrossReferanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
