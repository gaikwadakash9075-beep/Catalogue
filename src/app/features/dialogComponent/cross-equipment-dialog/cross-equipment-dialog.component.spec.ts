import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrossEquipmentDialogComponent } from './cross-equipment-dialog.component';

describe('CrossEquipmentDialogComponent', () => {
  let component: CrossEquipmentDialogComponent;
  let fixture: ComponentFixture<CrossEquipmentDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrossEquipmentDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrossEquipmentDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
