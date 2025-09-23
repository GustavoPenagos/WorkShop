import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterCita } from './register-cita';

describe('RegisterCita', () => {
  let component: RegisterCita;
  let fixture: ComponentFixture<RegisterCita>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterCita]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterCita);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
