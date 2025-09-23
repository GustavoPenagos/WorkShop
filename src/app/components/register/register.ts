import { Component, OnInit, signal } from "@angular/core";
import { ReactiveFormsModule, FormBuilder, FormsModule, Validators, FormGroup } from "@angular/forms";
import { RegisterService } from "../../services/register.service";
import { Router } from "@angular/router";

//Client.Model.ts
import { ClienteModel } from "../../models/ClienteModel";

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
    clienteBase: ClienteModel | null = null;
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
            })
        });
    }
    enviarDatos() {
        this.errorMessage = "";
        if (this.formClienteBase.valid) {
            console.log(this.formClienteBase.value)
            this.formClienteBase.value.cliente.celular = `${this.formClienteBase.value.cliente.celular}`
            this.clienteBase = {
                nombres: this.formClienteBase.value.cliente.nombres,
                apellidos: this.formClienteBase.value.cliente.apellidos,
                documento: this.formClienteBase.value.cliente.documento,
                correo: this.formClienteBase.value.cliente.correo,
                celular: this.formClienteBase.value.cliente.celular,
                presupuestoMaximo: this.formClienteBase.value.cliente.presupuestoMaximo,
                usuarios:[{
                    usuario1: this.formClienteBase.value.usuario.usuario1,
                    contrasenia: this.formClienteBase.value.usuario.contrasenia
                }],
                vehiculo:[{
                    placa: this.formClienteBase.value.vehiculo.placa,
                    marca: this.formClienteBase.value.vehiculo.marca,
                    modelo: this.formClienteBase.value.vehiculo.modelo,
                    color: this.formClienteBase.value.vehiculo.color
                }]
            };

            const password = this.formClienteBase.value.usuario.contrasenia
            console.log(this.clienteBase);
            this.serviceRegister.RegisterClient(this.clienteBase, password).subscribe(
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



    
    redirectToDashboard(): void {
        this.router.navigate(['/login'], { replaceUrl: true });
  }
}
