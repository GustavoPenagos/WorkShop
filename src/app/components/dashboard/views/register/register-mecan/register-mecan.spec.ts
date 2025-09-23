import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterMecan } from './register-mecan';

describe('RegisterMecan', () => {
  let component: RegisterMecan;
  let fixture: ComponentFixture<RegisterMecan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterMecan]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterMecan);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
