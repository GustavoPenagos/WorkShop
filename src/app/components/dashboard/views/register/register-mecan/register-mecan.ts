import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { VehiculoModel } from '../../../../../models/ClienteBase';
import { GetService } from '../../../../../services/get.service';
import { FotosVehiculo } from '../fotos-vehiculo/fotos-vehiculo';

@Component({
  selector: 'app-register-mecan',
  imports: [ReactiveFormsModule],
  templateUrl: './register-mecan.html',
  styleUrl: './register-mecan.css'
})
export class RegisterMecan implements OnInit{
  
    formMecanico!: FormGroup;
    slide: number = 0;
    estado: string[] = ["Inactivo", "Activo"];
    placa: string[] = [];
    errorMessage = "";
    placaModel: VehiculoModel[] | null = null;

    constructor(private fb: FormBuilder,
        private GetService: GetService
    ){
      const fechaActual = new Date();
      this.formMecanico = this.fb.group({
            mecanico: this.fb.group({
                nombre: ['', Validators.required],
                apellidos: ['', Validators.required],
                especialidad: ['', Validators.required],
                estado: [0]
            }),
        });
    }


    ngOnInit(): void {
        this.slide = 0;
        this.GetService.GetPlaca().subscribe({
        next: (response) => {
            console.log(response.body.result);
            this.placa = response.body.result;
        },
        error: (error) => {
            this.errorMessage = error.error?.message || 'Error al conectar con el servidor';
            console.error('Error en login:', this.errorMessage);
        }
        });

    }

    registerMV(){

    }

    soloNumeros(event: KeyboardEvent): void {
        const charCode = event.key.charCodeAt(0);
        if (charCode < 48 || charCode > 57) {
            event.preventDefault();

        }
    }

}
