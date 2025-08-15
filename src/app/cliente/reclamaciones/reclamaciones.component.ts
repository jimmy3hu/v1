import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reclamaciones',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule 
  ],
  templateUrl: './reclamaciones.component.html',
  styleUrls: ['./reclamaciones.component.css']
})
export class ReclamacionesComponent {
  form: FormGroup;
  servicios = ['Consulta médica', 'Vacunación', 'Cirugía', 'Tratamiento', 'Exámenes'];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      dni: ['', Validators.required],
      email: [''],
      telefono: [''],
      tipoServicio: ['', Validators.required],
      fecha: ['', Validators.required],
      detalle: ['', Validators.required],
      tipoReclamo: ['reclamo'],
      motivo: ['', Validators.required],
      acepta: [false, Validators.requiredTrue]
    });
  }

  enviar() {
    if (this.form.valid) {
      console.log('Formulario enviado:', this.form.value);
      alert('Reclamo enviado con éxito');
      this.form.reset();
    }
  }
}

