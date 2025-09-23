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
  private apiUrl = 'https://localhost:7024/api/Consult/GetPlaca'; // Cambia por tu URL real
  private key = "";
  data: Observable<Response>;

  constructor(
    private http: HttpClient,
    private router: Router,
    private encryption: Encryption,
  ) {
    this.data = {} as Observable<Response>;
  }

  GetPlaca(): Observable<Response> {
    const response = this.http.get<Response>(this.apiUrl).pipe(
      tap(response => {
        if (response.body.result != null) {
          console.log(response.body.result);
        } else {
          console.log(response.msgRsHdr);
        }
      }),
      catchError(error => {
        throw error;
      })
    ) as Observable<Response>;
    this.data = response
    return this.data;

  }
}