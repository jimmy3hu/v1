import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { ToastErrorComponent } from '../../cliente/components/toast-error/toast-error.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ToastErrorComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  verPassword = false;

  mensajeError = '';
  mostrarToastError = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  // 🧼 Limpieza quirúrgica del formulario
  resetFormulario(form: NgForm) {
    form.resetForm();
    this.email = '';
    this.password = '';
    this.verPassword = false;
  }

  // 🧠 Oculta el error al modificar campos
  ocultarError() {
    this.mostrarToastError = false;
    this.mensajeError = '';
  }

  // 🔐 Proceso de login quirúrgico
  onSubmit(form: NgForm) {
    if (form.invalid) {
      this.mensajeError = 'Por favor completa todos los campos 🐾.';
      this.mostrarToastError = true;
      return;
    }

    // 🧠 Validación visual previa del correo
    if (!this.email.includes('@') || !this.email.includes('.')) {
      this.mensajeError = 'Ese correo no parece válido 🐾. Revisa que tenga "@" y dominio.';
      this.mostrarToastError = true;
      return;
    }

    const payload = {
      correo: this.email.trim().toLowerCase(),   // ✅ nombre esperado por el backend
      contrasena: this.password                  // ✅ nombre esperado por el backend
    };

    this.authService.login(payload).subscribe({
      next: (res: any) => {
        console.log('🧠 Respuesta del backend:', res);

        const usuario = res.usuario;
        if (!usuario || !usuario.rol_id) {
          this.mensajeError = 'Usuario sin rol definido 🐾.';
          this.mostrarToastError = true;
          return;
        }

        // 🧠 Guardar sesión con AuthService
        this.authService.setUsuario(
          usuario.nombre_completo,
          usuario.rol_id,
          usuario.requiereCambio || false
        );
        this.authService.setToken(res.token);

        // 🔀 Redirección quirúrgica por rol
        const destino = usuario.rol_id === 1 ? '/admin/dashboard'
                      : usuario.rol_id === 2 ? '/cliente/inicio'
                      : '/dashboard';

        this.router.navigate([destino]).then(() => {
          this.resetFormulario(form); 
        });
      },
      error: (err) => {
        console.error('❌ Error en login:', err);
        console.warn('🐾 Intento de login fallido para:', this.email);

        if (err.status === 404) {
          this.mensajeError = 'Ups... no encontramos ese correo en AmigoVet 🐾. ¿Estás seguro que lo escribiste bien?';
        } else if (err.status === 401) {
          this.mensajeError = 'Mmm... esa contraseña no coincide 🐶. Intenta de nuevo o recupérala si la olvidaste.';
        } else {
          this.mensajeError = 'Algo no salió bien en nuestra clínica virtual 🐾. Intenta más tarde o avísanos si persiste.';
        }

        this.mostrarToastError = true;

        // ⏳ Feedback emocional persistente si es error grave
        setTimeout(() => {
          if (err.status !== 500) this.mostrarToastError = false;
        }, 4000);
      }
    });
  }
}



















