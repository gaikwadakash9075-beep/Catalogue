import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrossRelatedPartsDialogComponent } from './cross-related-parts-dialog.component';

describe('CrossRelatedPartsDialogComponent', () => {
  let component: CrossRelatedPartsDialogComponent;
  let fixture: ComponentFixture<CrossRelatedPartsDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrossRelatedPartsDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrossRelatedPartsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
