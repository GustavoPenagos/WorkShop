import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-authentication',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './auth.html',
    styleUrls: ['./auth.css']
})
export class Authentication {
  userName: string = "";
  password: string = "";
  isLoading: boolean = false;
  errorMessage: string = "";
  response: Response | null = null;
  cargando = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(): void {
    this.isLoading = true;
    this.errorMessage = "";

    this.authService.login(this.userName, this.password).subscribe({
      next: (response) => {
        if (response.body.result != null) {
          this.cargando = false;
          this.redirectToDashboard();
        } else {
          alert('Credenciales incorrectas');
        }
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error al conectar con el servidor';
        console.error('Error en login:', this.errorMessage);
      }
    });
  }

  redirectToDashboard(): void {
        this.router.navigate(['/dashboard'], { replaceUrl: true });
  }
}