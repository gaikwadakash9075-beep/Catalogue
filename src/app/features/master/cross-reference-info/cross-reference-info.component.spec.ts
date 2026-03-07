import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrossReferenceInfoComponent } from './cross-reference-info.component';

describe('CrossReferenceInfoComponent', () => {
  let component: CrossReferenceInfoComponent;
  let fixture: ComponentFixture<CrossReferenceInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrossReferenceInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrossReferenceInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
