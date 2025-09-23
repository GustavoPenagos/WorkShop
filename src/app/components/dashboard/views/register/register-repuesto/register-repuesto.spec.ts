import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterRepuesto } from './register-repuesto';

describe('RegisterRepuesto', () => {
  let component: RegisterRepuesto;
  let fixture: ComponentFixture<RegisterRepuesto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterRepuesto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterRepuesto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
