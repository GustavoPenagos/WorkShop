import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { RegisterService } from '../../../../../services/register.service';
import { MechanicModel } from '../../../../../models/mechanicModel';


@Component({
  selector: 'app-mechanic-register',
  imports: [ReactiveFormsModule],
  templateUrl: './mechanic-register.html',
  styleUrl: './mechanic-register.css'
})
export class MechanicRegister {

  formMecanicoBase!: FormGroup;
  estado: string[] = ['Inactivo', 'Activo'];

  constructor(private registerService: RegisterService,
    private fb: FormBuilder) {
    this.formMecanicoBase = this.fb.group({
        documento: ['', Validators.required],
        nombre: ['', Validators.required],
        apellidos: ['', Validators.required],
        especialidad: ['', Validators.required],
        estado: ['', Validators.required],
    });
  }

  enviarDatos() {
    if(this.formMecanicoBase.valid){
      const mechanichBase = this.getData(this.formMecanicoBase)
      const response = this.registerService.RegisterMechanic(mechanichBase).subscribe(
        data=>{
          if(Boolean(data.body.result != null)){
            alert('Regitro exitoso')
          }else{
            alert('Regitro fallido')
          }
        }
      )
    }
  }

  getData(data: FormGroup): MechanicModel{
    return {
        documento: data.value.documento,
        nombre: data.value.nombre,
        apellidos: data.value.apellidos,
        especialidad: data.value.especialidad,
        estado: data.value.estado
      }
  }
}
