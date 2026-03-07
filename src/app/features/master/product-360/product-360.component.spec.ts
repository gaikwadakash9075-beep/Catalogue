import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Product360Component } from './product-360.component';

describe('Product360Component', () => {
  let component: Product360Component;
  let fixture: ComponentFixture<Product360Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Product360Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Product360Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
