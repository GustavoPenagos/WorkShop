import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GetService } from '../../../../../services/get.service';
import { PlacaModel } from '../../../../../models/PlacaModel';
import { MechanicModel } from '../../../../../models/mechanicModel';
import { CitaModel } from '../../../../../models/citaModel';
import { RepuestoModel } from '../../../../../models/repuestoModel';
import { RegisterService } from '../../../../../services/register.service';
import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';

@Component({
  selector: 'app-register-evaluacion',
  imports: [ReactiveFormsModule],
  templateUrl: './register-evaluacion.html',
  styleUrl: './register-evaluacion.css'
})
export class RegisterEvaluacion implements OnInit {
  formEvaluacionBase!: FormGroup;
  imagenBase64!: string;
  imagenPreview: string = '';
  slide: number = 1;
  plca: PlacaModel[] = [];
  mecanico: MechanicModel[] = [];
  citaServicio: CitaModel[] = [];
  repuesto: RepuestoModel[] = [];

  constructor(private getService: GetService,
    private registerService: RegisterService,
    private fb: FormBuilder
  ) {
    const fechaActual = new Date();

    this.formEvaluacionBase = this.fb.group({
      placa: ['', Validators.required],
      mecanicoID: ['', Validators.required],
      citaId: ['', Validators.required],
      evaluacion: this.fb.group({
        descripcionDanios: ['', Validators.required],
        tiempoEstimado: ['', Validators.required],
        costoManoObra: ['', Validators.required]
      }),
      repuestoEvaluacion: this.fb.group({
        repuestoId: [0],
        cantidad: ['', Validators.required],
        cambioAdicional: ['', Validators.required]
      }),
      fotografiaVehiculo: this.fb.group({
        foto: ['', Validators.required]
      })
    });


  }

  ngOnInit(): void {
    this.slide = 1;
    this.getService.GetPlate().subscribe(
      data => {
        if (Boolean(data.body.result)) {
          this.plca = data.body.result;
        } else {
          console.log('Error en la respuesta');
        }
      }
    )
    this.getService.GetMechanic().subscribe(
      data => {
        if (Boolean(data.body.result)) {
          this.mecanico = data.body.result;
        }
      }
    )
    this.getService.GetCitaServicio().subscribe(
      data => {
        if (Boolean(data.body.result)) {
          this.citaServicio = data.body.result
        }
      }
    )
    this.getService.GetRepuestoService().subscribe(
      data => {
        if (Boolean(data.body.result)) {
          this.repuesto = data.body.result
        }
      }
    )

  }

  enviarDatos() {
    if(this.formEvaluacionBase.valid){
      const evaluacion = this.getData(this.formEvaluacionBase);
      console.log(evaluacion);
      this.registerService.RegisterEvaluacion(evaluacion).subscribe(
        data=>{
          if(Boolean(data.body.result)){
            alert('Registro exitoso');
          }
        }
      );
    }
  }
  sumarHoras(horas: number): Date {
  const fechaActual = new Date();
  fechaActual.setHours(fechaActual.getHours() + horas);
  return fechaActual;
}

  getData(evaluacion: FormGroup) : any{
    const fechaActual = new Date();
    return {
      evaluacion:{
        citaId :evaluacion.value.citaId,
        descripcionDanios: evaluacion.value.evaluacion.descripcionDanios,
        tiempoEstimado: evaluacion.value.evaluacion.tiempoEstimado,
        costoManoObra: evaluacion.value.evaluacion.costoManoObra
      },
      ruestoEvaluacion:{
        evaluacionId: evaluacion.value.repuestoEvaluacion.repuestoId,
        cantidad: evaluacion.value.repuestoEvaluacion.cantidad,
        cambioAdicional: evaluacion.value.repuestoEvaluacion.cambioAdicional
      },
      fotografiaVehiculo:{
        placa: evaluacion.value.placa,
        evaluacionId: 0,
        foto: this.imagenBase64,
        fechaCarga: fechaActual.toLocaleDateString()
      }
    }
  }

  soloNumeros(event: KeyboardEvent): void {
    const charCode = event.key.charCodeAt(0);
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();

    }
  }

  nextForm() {
    this.slide++;
  }

  prevForm() {
    this.slide--;
  }

  enviarImagen(): void {
    if (this.imagenBase64) {
      console.log('Enviando imagen en base64:', this.imagenBase64);

    } else {
      console.warn('No hay imagen cargada');
    }
  }

  cargarImagen(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagenBase64 = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

}
