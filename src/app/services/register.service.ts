import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { Response } from '../models/response';
import { Encryption } from '../encryption/encryption';
import { ClienteModel } from '../models/ClienteModel';
import { MechanicModel } from '../models/mechanicModel';
import { CitaModel } from '../models/citaModel';
import { RepuestoModel } from '../models/repuestoModel';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private apiUrl = 'https://localhost:7024/api/Registry'; // Cambiar por la URL de uso
  private key = "";
  data: Observable<Response>;

  constructor(
    private http: HttpClient,
    private router: Router,
    private encryption: Encryption,
  ) {
    this.data = {} as Observable<Response>;
  }

  RegisterClient(clienteBase: ClienteModel, password: string): Observable<Response> {
    this.key = this.encryption.encriptar(password);
      const headers = new HttpHeaders({
        'Encode': this.key,
      });
      return this.http.post<Response>(this.apiUrl + '/RegistryClient', clienteBase, { headers }).pipe(
        tap(response => {
          console.log(response);
          if (response.body.result != null) {

          } else {
            alert('Peticion fallida respuesta == null');
          }
        }),
        catchError(error => {
          alert('Error en consumo de API: ' + error);
          throw error;
        })
      ) as Observable<Response>;
  }

  RegisterMechanic(mechenicModel: MechanicModel) {
    return this, this.Executecommand('/RegistryMechanic', mechenicModel);
  }

  RegisterDate(citaServicio: CitaModel) {
    return this, this.Executecommand('/RegistryDate', citaServicio);
  }

  RegisterRepuesto(repuestoBase: RepuestoModel) {
    return this, this.Executecommand('/RegistryRepuesto', repuestoBase);
  }
  RegisterEvaluacion(evaluacionModel: any) {
    console.log(evaluacionModel);
    return this.Executecommand('/RegistryValoracion', evaluacionModel);
  }


  Executecommand(complement: string, data: any): Observable<Response> {
    return this.http.post<Response>(this.apiUrl + complement, data).pipe(
      tap(response => {
        console.log(response);
        if (response.body.result != null) {

        } else {
          alert('Peticion fallida respuesta == null');
        }
      }),
      catchError(error => {
        alert('Error en consumo de API: ' + error);
        throw error;
      })
    ) as Observable<Response>;
  }
}