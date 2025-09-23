import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GetService } from '../../../../../services/get.service';
import { PlacaModel } from '../../../../../models/PlacaModel';
import { CitaModel } from '../../../../../models/citaModel';
import { RegisterService } from '../../../../../services/register.service';
import { MechanicModel } from '../../../../../models/mechanicModel';

@Component({
  selector: 'app-register-cita',
  imports: [ReactiveFormsModule],
  templateUrl: './register-cita.html',
  styleUrl: './register-cita.css'
})

export class RegisterCita implements OnInit {

  formCitaBase!: FormGroup;
  mecanico!: MechanicModel[];
  placa!: PlacaModel[];
  citaBase!: CitaModel;
  estado: string[] = ['Inactivo', 'Activo']

  constructor(private getService: GetService,
    private registerService: RegisterService,
    private fb: FormBuilder) {
    const fechaActual = new Date();

    this.formCitaBase = this.fb.group({

      mecanicoID: ['', Validators.required],
      fechaSolicitud: fechaActual.toLocaleDateString(),
      fechaProgramada: ['', Validators.required],
      placa: ['', Validators.required],
      estado: ['', Validators.required]
    });

  }

  ngOnInit(): void {
    const mec = this.getService.GetMechanic().subscribe(
      data => {
        if (data.body.result != null) {
          this.mecanico = data.body.result
        } else {
          alert(data.msgRsHdr.error.statusDesc)
        }
      }
    )

    const placa = this.getService.GetPlate().subscribe(
      data => {
        if (data.body.result != null) {
          this.placa = data.body.result
        } else {
          alert(data.msgRsHdr.error.statusDesc)
        }
      }
    )
  }

  enviarDatos() {
    if(this.formCitaBase.valid){
      const citaModel = this.getData(this.formCitaBase)
      const response = this.registerService.RegisterDate(citaModel).subscribe(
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

  getData(data: FormGroup) : CitaModel{
    return {
      citaId: 0,
      mecanicoID: data.value.mecanicoID,
      fechaSolicitud: data.value.fechaSolicitud,
      fechaProgramada: data.value.fechaProgramada,
      placa: data.value.placa,
      estado: data.value.estado,
    }
  }
}
