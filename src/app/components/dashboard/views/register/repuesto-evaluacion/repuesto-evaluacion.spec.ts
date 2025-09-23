import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepuestoEvaluacion } from './repuesto-evaluacion';

describe('RepuestoEvaluacion', () => {
  let component: RepuestoEvaluacion;
  let fixture: ComponentFixture<RepuestoEvaluacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepuestoEvaluacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RepuestoEvaluacion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
