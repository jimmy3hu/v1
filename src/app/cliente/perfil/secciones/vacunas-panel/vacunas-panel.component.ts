import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota } from '../mascota.model';
import { Vacuna } from './vacunas.model';

@Component({
  selector: 'app-vacunas-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vacunas-panel.component.html',
  styleUrls: ['./vacunas-panel.component.css']
})
export class VacunasPanelComponent {
  @Input() mascotas: Mascota[] = [];

  mascotaMostrandoFormulario?: string;

  nuevaVacuna: Vacuna = {
    nombre: '',
    fecha: new Date(),
    aplicada: false,
    origen: 'manual'
  };

  // ✅ Lista de vacunas sugeridas para el datalist
  vacunasSugeridas: string[] = [
    'Rabia',
    'Parvovirus',
    'Moquillo',
    'Leptospirosis',
    'Hepatitis',
    'Triple Felina',
    'Leucemia Felina',
    'Bordetella',
    'Coronavirus Canino'
  ];

  tieneVacunas(mascota: Mascota): boolean {
    return Array.isArray(mascota.vacunas) && mascota.vacunas.length > 0;
  }

  marcarComoAplicada(mascota: Mascota, vacuna: Vacuna): void {
    vacuna.aplicada = true;
    vacuna.origen = 'manual';
    vacuna.observaciones = vacuna.observaciones ?? '💚 Confirmada manualmente por el dueño';
  }

  abrirFormulario(mascota: Mascota): void {
    this.mascotaMostrandoFormulario = mascota.id;
    this.nuevaVacuna = {
      nombre: '',
      fecha: new Date(),
      aplicada: false,
      origen: 'manual'
    };
  }

  cerrarFormulario(): void {
    this.mascotaMostrandoFormulario = undefined;
  }

  guardarVacuna(mascota: Mascota): void {
    if (!this.nuevaVacuna.nombre.trim()) return;
    if (!mascota.vacunas) mascota.vacunas = [];
    mascota.vacunas = [...mascota.vacunas, { ...this.nuevaVacuna }];
    this.cerrarFormulario();
  }
}


