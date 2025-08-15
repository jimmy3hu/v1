import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NewUserService } from './new-user.service';

@Component({
  selector: 'app-new-user',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './new-user.component.html',
  styleUrls: ['./new-user.component.css']
})
export class NewUserComponent {
  form: FormGroup;
  cargando = false;
  mensajeError: string | null = null;
  mensajeExito: string | null = null;

  constructor(
    private fb: FormBuilder,
    private newUserService: NewUserService
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      direccion: ['', Validators.required],
      tipoMascota: ['', Validators.required],
      motivo: ['', Validators.required]
    });
  }

  registrarEmergencia(): void {
    if (this.form.invalid) {
      this.mensajeError = 'Completa todos los campos correctamente';
      return;
    }

    this.cargando = true;
    this.mensajeError = null;
    this.mensajeExito = null;

    this.newUserService.registrarEmergencia(this.form.value).subscribe({
      next: () => {
        this.mensajeExito = 'Reserva registrada con éxito';
        this.form.reset();
      },
      error: (err: any) => {
        console.error('🚨 Error al registrar emergencia:', err);
        this.mensajeError = 'No se pudo registrar la emergencia. Intenta nuevamente.';
      },
      complete: () => {
        this.cargando = false;
      }
    });
  }
}