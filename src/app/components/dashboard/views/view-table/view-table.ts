import { Component, OnInit } from '@angular/core';
import { ClienteModel } from '../../../../models/ClienteBase';

@Component({
  selector: 'app-view-table',
  imports: [],
  templateUrl: './view-table.html',
  styleUrl: './view-table.css'
})
export class ViewTable implements OnInit{
  clienteModel: ClienteModel[] = [];
  currentUrl: string = '';

  ngOnInit(): void {
      this.clienteModel= [
      {
        nombres:'prueba',
        apellidos:'prueba',
        celular:'321',
        correo:'prueba',
        documento:'1235241',
        presupuestoMaximo:'10000'
      }
    ]
  }
  

  editFrom(){

  }

  deleteForm(){

  }

}
