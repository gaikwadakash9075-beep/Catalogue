import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewEquipmentRelatedPartComponent } from './view-equipment-related-part.component';

describe('ViewEquipmentRelatedPartComponent', () => {
  let component: ViewEquipmentRelatedPartComponent;
  let fixture: ComponentFixture<ViewEquipmentRelatedPartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewEquipmentRelatedPartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewEquipmentRelatedPartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
