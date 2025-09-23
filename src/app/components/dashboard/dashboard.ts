import { Component, OnDestroy, OnInit } from '@angular/core';
import { ViewTable } from './views/view-table/view-table';
import { Evaluacion } from './views/register/evaluacion/evaluacion';
import { FotosVehiculo } from './views/register/fotos-vehiculo/fotos-vehiculo';
import { Repuesto } from './views/register/repuesto/repuesto';
import { RegisterMecan } from './views/register/register-mecan/register-mecan';
import { RepuestoEvaluacion } from './views/register/repuesto-evaluacion/repuesto-evaluacion';

@Component({
  selector: 'app-dashboard',
  imports: [
    ViewTable,
    Evaluacion,
    FotosVehiculo,
    Repuesto,
    RegisterMecan,
    RepuestoEvaluacion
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
