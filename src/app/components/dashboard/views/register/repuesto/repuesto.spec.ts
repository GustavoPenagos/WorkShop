import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Repuesto } from './repuesto';

describe('Repuesto', () => {
  let component: Repuesto;
  let fixture: ComponentFixture<Repuesto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Repuesto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Repuesto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
