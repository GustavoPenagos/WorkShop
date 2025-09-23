import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FotosVehiculo } from './fotos-vehiculo';

describe('FotosVehiculo', () => {
  let component: FotosVehiculo;
  let fixture: ComponentFixture<FotosVehiculo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FotosVehiculo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FotosVehiculo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
