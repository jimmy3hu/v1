import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-cambiar-contraseña',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './cambiar-contraseña.component.html',
  styleUrls: ['./cambiar-contraseña.component.css']
})
export class CambiarContraseñaComponent {
  nueva: string = '';
  confirmar: string = '';
  error: string = '';
  exito: boolean = false;

  verNueva: boolean = false;
  verConfirmar: boolean = false;

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit(form: NgForm): void {
    // 🧠 Validación emocional
    if (!form.valid) {
      this.error = 'Completa todos los campos correctamente.';
      this.exito = false;
      return;
    }

    if (this.nueva !== this.confirmar) {
      this.error = 'Las contraseñas no coinciden.';
      this.exito = false;
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      this.error = 'Sesión no válida. Inicia sesión nuevamente.';
      this.exito = false;
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    // 🔐 Petición protegida
    this.http.post('http://localhost:3000/api/cambiar-contrasena', {
      nueva: this.nueva
    }, { headers }).subscribe({
      next: () => {
        this.exito = true;
        this.error = '';
        // 🧭 Redirección emocional
        setTimeout(() => this.router.navigate(['/perfil']), 2000);
      },
      error: (err) => {
        this.error = err.error?.error || 'Error al cambiar la contraseña. Intenta nuevamente.';
        this.exito = false;
      }
    });
  }
}
