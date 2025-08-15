import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota } from '../mascota.model';
import { Tratamiento } from './tratamiento.model';

@Component({
  selector: 'app-tratamientos-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tratamientos-panel.component.html',
  styleUrls: ['./tratamientos-panel.component.css']
})
export class TratamientosPanelComponent {
  @Input() mascotas: Mascota[] = [];

  mascotaMostrandoFormulario?: string;
  nuevoTratamiento: Partial<Tratamiento> = {};

  abrirFormulario(mascota: Mascota): void {
    this.mascotaMostrandoFormulario = mascota.id;
    this.nuevoTratamiento = {
      mascotaId: mascota.id,
      fechaInicio: new Date()
    };
  }

  cerrarFormulario(): void {
    this.mascotaMostrandoFormulario = undefined;
    this.nuevoTratamiento = {};
  }

  guardarTratamiento(mascota: Mascota): void {
    if (!this.nuevoTratamiento.nombre?.trim() || !this.nuevoTratamiento.fechaInicio) return;

    const nuevo: Tratamiento = {
      id: crypto.randomUUID(),
      mascotaId: mascota.id,
      nombre: this.nuevoTratamiento.nombre.trim(),
      descripcion: this.nuevoTratamiento.descripcion?.trim(),
      fechaInicio: new Date(this.nuevoTratamiento.fechaInicio),
      fechaFin: this.nuevoTratamiento.fechaFin ? new Date(this.nuevoTratamiento.fechaFin) : undefined,
      veterinario: this.nuevoTratamiento.veterinario?.trim(),
      observaciones: this.nuevoTratamiento.observaciones?.trim()
    };

    mascota.tratamientos = [...(mascota.tratamientos ?? []), nuevo];
    this.cerrarFormulario();
  }

  eliminarTratamiento(mascota: Mascota, tratamiento: Tratamiento): void {
    mascota.tratamientos = (mascota.tratamientos ?? []).filter(t => t.id !== tratamiento.id);
  }
}

