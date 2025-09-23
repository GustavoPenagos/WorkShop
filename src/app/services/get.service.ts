import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { Response } from '../models/response';
import { Encryption } from '../encryption/encryption';

@Injectable({
  providedIn: 'root'
})
export class GetService {
  private apiUrl = 'https://localhost:7024/api/Consult'; // Cambia por tu URL real
  private key = "";
  data: Observable<Response>;

  constructor(
    private http: HttpClient
  ) {
    this.data = {} as Observable<Response>;
  }

  GetClient() {
    return this.ExcuteCommand('/GetCliente');
  }
  GetMechanic() {
    return this.ExcuteCommand('/GetMecanico');
  }
  GetPlate() {
    return this.ExcuteCommand('/GetPlaca');
  }
  GetCitaServicio() {
    return this.ExcuteCommand('/GetCitaServicio');
  }
  GetRepuestoService() {
    return this.ExcuteCommand('/GetProducto');
  }


  ExcuteCommand(complement: string): Observable<Response> {
    const response = this.http.get<Response>(this.apiUrl + complement).pipe(
      tap(response => {

      }),
      catchError(error => {
        throw error;
      })
    ) as Observable<Response>;
    this.data = response
    return this.data;
  }
}