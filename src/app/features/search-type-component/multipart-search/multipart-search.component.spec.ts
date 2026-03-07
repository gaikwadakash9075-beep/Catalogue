import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultipartSearchComponent } from './multipart-search.component';

describe('MultipartSearchComponent', () => {
  let component: MultipartSearchComponent;
  let fixture: ComponentFixture<MultipartSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultipartSearchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MultipartSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
