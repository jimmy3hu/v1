import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastErrorComponent } from '../../cliente/components/toast-error/toast-error.component';

@Component({
  selector: 'app-recuperar-contrasena',
  standalone: true,
  imports: [CommonModule, FormsModule, ToastErrorComponent],
  templateUrl: './recuperar-contrasena.component.html',
  styleUrls: ['./recuperar-contrasena.component.css']
})
export class RecuperarContrasenaComponent {
  email: string = '';
  mensajeExito: string = '';
  mensajeError: string = '';
  mostrarToastError: boolean = false;

  enviarInstrucciones(): void {
    if (this.email.trim() === '') {
      this.mensajeExito = '';
      this.mensajeError = 'Por favor ingresa un correo válido 🐾.';
      this.mostrarToastError = true;
      return;
    }

    // Simulación de envío
    this.mensajeExito = 'Si el correo está registrado, recibirás instrucciones 🐾.';
    this.mensajeError = '';
    this.mostrarToastError = false;
  }

  ocultarError(): void {
    this.mostrarToastError = false;
    this.mensajeError = '';
  }
}




