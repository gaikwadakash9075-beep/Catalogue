import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttributeSearchComponent } from './attribute-search.component';

describe('AttributeSearchComponent', () => {
  let component: AttributeSearchComponent;
  let fixture: ComponentFixture<AttributeSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttributeSearchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttributeSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
