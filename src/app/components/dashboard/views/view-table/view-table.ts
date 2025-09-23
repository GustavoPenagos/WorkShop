import { Component, OnInit } from '@angular/core';
import { GetService } from '../../../../services/get.service';
import { ClienteModel } from '../../../../models/ClienteModel';

@Component({
  selector: 'app-view-table',
  imports: [],
  templateUrl: './view-table.html',
  styleUrl: './view-table.css'
})
export class ViewTable implements OnInit{
  currentUrl!: string;
  errorMessage!: string
  clientList: ClienteModel[] = []


  constructor(private getService:GetService){}

  ngOnInit(): void {
      const response = this.getService.GetClient().subscribe({
      next: (data) => {
        console.log(data.body.result);
        this.clientList = data.body.result;
        console.log(this.clientList);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error al conectar con el servidor';
        console.error('Error en login:', this.errorMessage);
      }
    });
  }
  

  editFrom(){

  }

  deleteForm(){

  }

}
