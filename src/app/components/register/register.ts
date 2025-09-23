import { Component, OnInit, signal } from "@angular/core";
import { ReactiveFormsModule, FormBuilder, FormsModule, Validators, FormGroup } from "@angular/forms";
import { RegisterService } from "../../services/register.service";
import { Router } from "@angular/router";

//Client.Model.ts
import { ClienteBase } from "../../models/ClienteBase";

@Component({
    selector: 'app-register',
    imports: [FormsModule, ReactiveFormsModule],
    templateUrl: './register.html',
    styleUrls: ['./register.css']
})

export class Regiter implements OnInit {
    estado: string[] = ["Inactivo", "Activo"];
    slide: number = 0;
    formClienteBase!: FormGroup;
    clienteBase: ClienteBase | null = null;
    errorMessage: string = "";

    ngOnInit(): void {
        this.slide = 1;
    };

    constructor(private fb: FormBuilder,
        private serviceRegister: RegisterService,
        private router: Router) {

        const fechaActual = new Date();

        this.formClienteBase = this.fb.group({
            cliente: this.fb.group({
                nombres: ['', Validators.required],
                apellidos: ['', Validators.required],
                documento: ['', Validators.required],
                correo: ['', Validators.required],
                celular: ['', Validators.required],
                presupuestoMaximo: ['0']
            }),
            usuario: this.fb.group({
                usuario1: ['', Validators.required],
                contrasenia: ['', Validators.required]
            }),
            vehiculo: this.fb.group({
                placa: ['', Validators.required],
                marca: ['', Validators.required],
                modelo: ['', Validators.required],
                color: ['', Validators.required],
                año: ['', Validators.required]
            }),
            citaServicio: this.fb.group({
                fechaSolicitud: [fechaActual.toLocaleDateString(), Validators.required],
                fechaProgramada: ['', Validators.required],
                estado: [0]
            })
        });
    }
    enviarDatos() {
        this.errorMessage = "";
        if (this.formClienteBase.valid) {
            this.formClienteBase.value.cliente.celular = `${this.formClienteBase.value.cliente.celular}`
            const clienteBase = this.formClienteBase.value as ClienteBase;
            this.serviceRegister.Register(clienteBase).subscribe(
                data=>{
                    if(data.body.result != null){
                        console.log('Redireccion')
                        this.redirectToDashboard()
                    }else{
                        console.log('Respuesta de error API')
                    }
                })
        
        } else {
            console.log('form no valid');
        }
    }

    nextForm() {
        this.slide++;
    }
    prevForm() {
        this.slide--;
    }

    soloNumeros(event: KeyboardEvent): void {
        const charCode = event.key.charCodeAt(0);
        if (charCode < 48 || charCode > 57) {
            event.preventDefault();

        }
    }

    soloCeroUno(event: KeyboardEvent): void {
        const key = event.key;
        if (key !== '0' && key !== '1') {
            event.preventDefault();
        }
    }

    // cargarImagen(event: Event): void {
    //     const file = (event.target as HTMLInputElement).files?.[0];
    //     if (file) {
    //         const reader = new FileReader();
    //         reader.onload = () => {
    //             this.imagenBase64 = reader.result as string;
    //             this.imagenPreview = reader.result;
    //         };
    //         reader.readAsDataURL(file);
    //     }
    // }

    // enviarImagen(): void {
    //     if (this.imagenBase64) {
    //         console.log('Enviando imagen en base64:', this.imagenBase64);
    //         // Aquí puedes hacer un POST al backend
    //         // this.http.post('/api/imagen', { imagen: this.imagenBase64 }).subscribe(...)
    //     } else {
    //         console.warn('No hay imagen cargada');
    //     }
    // }
    redirectToDashboard(): void {
        this.router.navigate(['/login'], { replaceUrl: true });
  }
}
