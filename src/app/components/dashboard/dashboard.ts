import { Component, OnDestroy, OnInit } from '@angular/core';
import { ViewTable } from './views/view-table/view-table';
import { MechanicRegister } from './views/register/mechanic-register/mechanic-register';
import { RegisterCita } from './views/register/register-cita/register-cita';
import { RegisterEvaluacion } from './views/register/register-evaluacion/register-evaluacion';
import { RegisterRepuesto } from './views/register/register-repuesto/register-repuesto';

@Component({
  selector: 'app-dashboard',
  imports: [
    ViewTable,
    MechanicRegister,
    RegisterCita,
    RegisterEvaluacion,
    RegisterRepuesto
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})

export class Dashboard implements OnInit{
  view: number = 0
  

  ngOnInit() {
    this.view = 0
  }

  changeViewTable(views: number){
    this.view = views
  }

  
}
