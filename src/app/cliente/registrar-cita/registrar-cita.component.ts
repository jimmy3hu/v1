import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registrar-cita',
  standalone: true,
  templateUrl: './registrar-cita.component.html',
  styleUrls: ['./registrar-cita.component.css'],
  imports: [CommonModule, ReactiveFormsModule],
})
export class RegistrarCitaComponent implements OnInit {
  citaForm: FormGroup;
  servicioId: number;
  cargandoCita = false;
  citaRegistrada = false;
  fechaMinima: string;
  estadoBurbuja: string = '¿Me ayudas a completar todo? 🐱';
  nombreCorregido: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.servicioId = Number(this.route.snapshot.paramMap.get('id'));
    this.fechaMinima = new Date().toISOString().split('T')[0];

    this.citaForm = this.fb.group({
      nombreCliente: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', Validators.required],
      observaciones: [''],
    });
  }

  ngOnInit(): void {
    this.citaForm.valueChanges.subscribe(() => {
      this.actualizarEstadoBurbuja();
    });
  }

  formatearNombre(): void {
    const nombreControl = this.citaForm.get('nombreCliente');
    if (nombreControl) {
      const valor = nombreControl.value;
      if (valor && typeof valor === 'string') {
        const corregido = valor
          .trim()
          .replace(/\s+/g, ' ')
          .split(' ')
          .map((p: string) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
          .join(' ');

        if (corregido !== valor) {
          nombreControl.setValue(corregido, { emitEvent: false });
          this.nombreCorregido = true;

          // Oculta la burbuja emocional después de 3 segundos
          setTimeout(() => {
            this.nombreCorregido = false;
          }, 3000);
        }
      }
    }
  }

  enviarCita(): void {
    if (this.citaForm.valid) {
      this.cargandoCita = true;

      const datos = {
        ...this.citaForm.value,
        servicioId: this.servicioId,
      };

      setTimeout(() => {
        console.log('Cita registrada:', datos);
        this.citaRegistrada = true;

        const nombreCapitalizado = datos.nombreCliente
          .trim()
          .replace(/\s+/g, ' ')
          .split(' ')
          .map((p: string) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
          .join(' ');

        this.estadoBurbuja = `¡Cita registrada con éxito, ${nombreCapitalizado}! 🐾`;
        this.cargandoCita = false;

        setTimeout(() => {
          this.router.navigate(['/cliente/servicios']);
        }, 2000);
      }, 2000);
    } else {
      this.citaForm.markAllAsTouched();
      this.actualizarEstadoBurbuja();
    }
  }

  regresar(): void {
    this.router.navigate(['/cliente/servicios']);
  }

  actualizarHora(event: Event): void {
    const input = event.target as HTMLInputElement;
    const hora = input.value;
    this.citaForm.get('hora')?.setValue(hora);
  }

  actualizarEstadoBurbuja(): void {
    if (this.citaRegistrada) return;

    const nombre = this.citaForm.get('nombreCliente')?.value?.trim();
    const fecha = this.citaForm.get('fecha')?.value;
    const hora = this.citaForm.get('hora')?.value;

    const hayContenido = nombre || fecha || hora;

    if (this.citaForm.valid) {
      this.estadoBurbuja = '¡Perfecto! Vamos a registrarlo 😺';
    } else if (hayContenido) {
      this.estadoBurbuja = '¡Ya casi está listo! 🐾';
    } else {
      this.estadoBurbuja = '¿Me ayudas a completar todo? 🐱';
    }
  }
}








