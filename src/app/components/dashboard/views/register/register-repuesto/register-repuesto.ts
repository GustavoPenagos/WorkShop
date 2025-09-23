import { booleanAttribute, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RepuestoModel } from '../../../../../models/repuestoModel';
import { RegisterService } from '../../../../../services/register.service';

@Component({
  selector: 'app-register-repuesto',
  imports: [ReactiveFormsModule],
  templateUrl: './register-repuesto.html',
  styleUrl: './register-repuesto.css'
})
export class RegisterRepuesto implements OnInit {

  formRepuestoBase!: FormGroup;

  constructor(private fb: FormBuilder,
    private registerService: RegisterService
  ) {
    const fechaActual = new Date();

    this.formRepuestoBase = this.fb.group({
      nombre: ['', Validators.required],
      precioUnitario: ['', Validators.required]
    });
  }

  ngOnInit(): void {

  }


  soloNumeros(event: KeyboardEvent): void {
    const charCode = event.key.charCodeAt(0);
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();

    }
  }
  enviarDatos() {
    if(this.formRepuestoBase.valid){
      const repuestoModel = this.getData(this.formRepuestoBase)
      this.registerService.RegisterRepuesto(repuestoModel).subscribe(
        data=>{
          if(Boolean(data.body.result)){
            alert('Registro exitoso');
          }

        }
      )
    }
  }

  getData(data: FormGroup) : RepuestoModel{
    return {
      repuestoId: 0,
      nombre: data.value.nombre,
      precioUnitario: data.value.precioUnitario
    }
  }
}
