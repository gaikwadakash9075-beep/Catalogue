import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartDetailDialogComponent } from './part-detail-dialog.component';

describe('PartDetailDialogComponent', () => {
  let component: PartDetailDialogComponent;
  let fixture: ComponentFixture<PartDetailDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartDetailDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartDetailDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
