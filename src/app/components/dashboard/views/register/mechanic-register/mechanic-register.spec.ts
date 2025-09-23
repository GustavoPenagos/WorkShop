import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MechanicRegister } from './mechanic-register';

describe('MechanicRegister', () => {
  let component: MechanicRegister;
  let fixture: ComponentFixture<MechanicRegister>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MechanicRegister]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MechanicRegister);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
