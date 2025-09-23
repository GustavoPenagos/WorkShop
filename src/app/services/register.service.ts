import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { Response } from '../models/response';
import { Encryption } from '../encryption/encryption';
import { ClienteBase } from '../models/ClienteBase';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private apiUrl = 'https://localhost:7024/api/Registry/Registry'; // Cambiar por la URL de uso
  private key = "";
  data: Observable<Response>;

  constructor(
    private http: HttpClient,
    private router: Router,
    private encryption: Encryption,
  ) {
    this.data = {} as Observable<Response>;
  }

  Register(clienteBase: ClienteBase): Observable<Response> {
    this.key = this.encryption.encriptar(clienteBase.usuario.contrasenia);
    const headers = new HttpHeaders({
      'Encode': this.key,
    });
    
    const response = this.http.post<Response>(this.apiUrl, clienteBase, { headers }).pipe(
      tap(response => {
        console.log(response);
        if (response.body.result != null) {
          
        }else{
          alert('Peticion fallida respuesta == null');
        }
      }),
      catchError(error => {
        alert('Error en consumo de API: ' + error);
        throw error;
      })
    ) as Observable<Response>;
    this.data = response
    return this.data;
  }
}