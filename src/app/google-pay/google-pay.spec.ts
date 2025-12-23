import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GooglePay } from './google-pay';

describe('GooglePay', () => {
  let component: GooglePay;
  let fixture: ComponentFixture<GooglePay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GooglePay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GooglePay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
