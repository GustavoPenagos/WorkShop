import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterEvaluacion } from './register-evaluacion';

describe('RegisterEvaluacion', () => {
  let component: RegisterEvaluacion;
  let fixture: ComponentFixture<RegisterEvaluacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterEvaluacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterEvaluacion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
