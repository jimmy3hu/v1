import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-mascota-form',
  templateUrl: './mascota-form.component.html',
  styleUrls: ['./mascota-form.component.css'],
  imports: [CommonModule, ReactiveFormsModule] // ✅ Activación de formularios reactivos
})
export class MascotaFormComponent {
  formularioMascota: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formularioMascota = this.fb.group({
      nombre: ['', Validators.required],
      edad: [null, [Validators.required, Validators.min(0)]],
      sexo: ['', Validators.required],
      raza: ['', Validators.required],
      fotoUrl: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+\.(jpg|jpeg|png|webp)$/)]],
      observaciones: ['']
    });
  }

  campoInvalido(campo: string): boolean {
    const control = this.formularioMascota.get(campo);
    return control?.invalid && control?.touched || false;
  }

  guardarMascota(): void {
    if (this.formularioMascota.valid) {
      // lógica de guardado
    } else {
      this.formularioMascota.markAllAsTouched();
      // mostrar feedback emocional
    }
  }

  cancelar(): void {
    this.formularioMascota.reset();
  }
}

