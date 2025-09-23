import { Component, OnInit } from '@angular/core';
import { PlacaResponse } from '../../../../../models/placa';
import { FormBuilder, FormControl, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GetService } from '../../../../../services/get.service';
import { VoidExpression } from '@angular/compiler';
@Component({
  selector: 'app-evaluacion',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './evaluacion.html',
  styleUrl: './evaluacion.css'
})
export class Evaluacion implements OnInit{
  placaslist: string[] = [];
  formEvaluacion!: FormGroup;
  placaLoad!: PlacaResponse
  placaSelect = "";
  formulario = new FormGroup({
    placa: new FormControl('')
  });

  constructor(private getService: GetService,
    private fb: FormBuilder){
    this.formEvaluacion = fb.group({
      Evaluacion: this.fb.group({
        descripcionDanios: ['', Validators.required],
        tiempoEstimado: ['', Validators.required],
        costoManoObra: ['', Validators.required],
    })
      
    })

  }
  ngOnInit(): void {
      const response = this.getService.GetPlaca().subscribe(
        data=>{
          if(data != null){
            console.log(data);
            this.placaslist = data.body.result;
          }
        }
      )
  }
  enviarDatos(){
    
  }

  dataLoad(){
    const itemSeleccionado = this.formulario.get('placa')?.value;
    console.log('Placa seleccionada:', itemSeleccionado);
  }

  soloNumeros(event: KeyboardEvent): void {
        const charCode = event.key.charCodeAt(0);
        if (charCode < 48 || charCode > 57) {
            event.preventDefault();

        }
    }
}
