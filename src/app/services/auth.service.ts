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
export class AuthService {
  private apiUrl = 'https://localhost:7024/api/User/LogIn'; // Cambia por tu URL real
  private key = "";
  data: Observable<Response>;

  constructor(
    private http: HttpClient,
    private router: Router,
    private encryption: Encryption,
  ) {
    this.data = {} as Observable<Response>;
  }

  login(username: string, password: string): Observable<Response> {
    this.key = this.encryption.encriptar(username + ';' + password);
    console.log('encriptado http ' + this.key);
    const headers = new HttpHeaders({
      'Encode': this.key
    });
    const response = this.http.get<Response>(this.apiUrl, { headers }).pipe(
      tap(response => {
        if (response.body.result != null) {
          console.log('Autenticacion exitosa');
        } else {
          console.log('Usuario o contraseña invalida');
        }
      }),
      catchError(error => {
        alert('Error en login: ' + error);
        throw error;
      })
    ) as Observable<Response>;
    this.data = response
    return this.data;

  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}