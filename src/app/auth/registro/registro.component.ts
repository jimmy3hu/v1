import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { environment } from '../../../../src/environments/environment';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  imagenPrevia: string | ArrayBuffer | null = null;
  imagenMascotaPrevia: string | null = null;
  fotoUsuario: File | null = null;
  fotoMascota: File | null = null;
  generoUsuario: string = '';
  tipoMascota: string = ''; 
  mostrarNotificacion: boolean = false;
  mensajeError: string | null = null;

  constructor(
    private router: Router,
    private authService: AuthService,
    private http: HttpClient
  ) {}

  // 📷 Vista previa de foto de usuario
  mostrarVistaPrevia(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const lector = new FileReader();
      lector.onload = () => this.imagenPrevia = lector.result;
      lector.readAsDataURL(file);
      this.fotoUsuario = file;
    }
  }

  // 🐾 Vista previa de foto de mascota
  mostrarVistaPreviaMascota(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const lector = new FileReader();
      lector.onload = () => this.imagenMascotaPrevia = lector.result as string;
      lector.readAsDataURL(file);
      this.fotoMascota = file;
    }
  }

  // 🧾 Registro completo de usuario + mascota
  onSubmit(form: NgForm): void {
    if (!form.valid) {
      this.mensajeError = 'Por favor, completa todos los campos obligatorios correctamente.';
      this.mostrarNotificacion = true;
      setTimeout(() => {
        this.mostrarNotificacion = false;
        this.mensajeError = null;
      }, 3000);
      return;
    }

    const datos = form.value;

    // 🛡️ Validación de contraseña mínima
    if (!datos.clave || datos.clave.trim().length < 8) {
      this.mensajeError = 'La contraseña debe tener al menos 8 caracteres.';
      this.mostrarNotificacion = true;
      return;
    }

    const formDataUsuario = new FormData();

    // 🧬 Usuario clínico
    formDataUsuario.append('nombre_completo', datos.nombre);
    formDataUsuario.append('correo', datos.correo);
    formDataUsuario.append('telefono', datos.telefono);
    formDataUsuario.append('contrasena', datos.clave);
    formDataUsuario.append('genero', datos.generoUsuario);
    formDataUsuario.append('rol', 'cliente'); 
    formDataUsuario.append('rol_id', '2');
    formDataUsuario.append('direccion', datos.direccion || '');
    formDataUsuario.append('fecha_nacimiento', datos.fecha_nacimiento || '');
    if (this.fotoUsuario) {
      formDataUsuario.append('fotoUsuario', this.fotoUsuario);
    }

    // 🔗 Registrar usuario
    this.http.post<any>(`${environment.apiUrl}/usuarios`, formDataUsuario).subscribe({
      next: (response) => {
        const usuarioId = response.usuario?.id;
        const nombre = response.usuario?.nombre_completo || datos.nombre;
        const rol_id = response.usuario?.rol_id || 2;
        const requiereCambio = response.requiereCambio || false;

        this.authService.setUsuario(nombre, rol_id, requiereCambio);

        // 🐾 Mascota vinculada
        const formDataMascota = new FormData();
        formDataMascota.append('nombre', datos.nombreMascota);
        formDataMascota.append('raza', datos.raza);
        formDataMascota.append('edad', datos.edad);
        formDataMascota.append('peso', datos.peso);
        formDataMascota.append('sexo', datos.sexo);
        formDataMascota.append('observaciones', datos.observaciones);
        formDataMascota.append('usuario_id', usuarioId);
        if (this.fotoMascota) {
          formDataMascota.append('fotoMascota', this.fotoMascota);
        }

        // 🐾 Registrar mascota
        this.http.post<any>(`${environment.apiUrl}/mascotas`, formDataMascota).subscribe({
          next: () => {
            this.mensajeError = null;
            this.mostrarNotificacion = true;
            setTimeout(() => {
              this.mostrarNotificacion = false;
              if (requiereCambio) {
                this.router.navigate(['/cambiar-contraseña']);
              } else {
                this.router.navigate(['/cliente/servicios']);
              }
            }, 2500);
          },
          error: () => {
            this.mensajeError = 'Usuario registrado, pero hubo un error al registrar la mascota.';
            this.mostrarNotificacion = true;
            setTimeout(() => {
              this.mostrarNotificacion = false;
              this.mensajeError = null;
            }, 3000);
          }
        });
      },
      error: () => {
        this.mensajeError = 'Error al registrar usuario. Intenta nuevamente.';
        this.mostrarNotificacion = true;
        setTimeout(() => {
          this.mostrarNotificacion = false;
          this.mensajeError = null;
        }, 3000);
      }
    });
  }
}

