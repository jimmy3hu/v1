import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota } from '../mascota.model';

@Component({
  selector: 'app-mascota-card',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './mascota-card.component.html',
  styleUrls: ['./mascota-card.component.css']
})
export class MascotaCardComponent {
  @Input() mascota!: Mascota;
  @Input() esAdmin: boolean = false;

  @Output() mascotaActualizada = new EventEmitter<Mascota>();

  modoEdicion: boolean = false;

  // 🩻 Estado para nueva cirugía
  nuevaCirugia: string = '';
  fechaCirugia: Date | null = null;
  mostrarFormulario: boolean = false;

  activarEdicion(): void {
    this.modoEdicion = true;
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.mostrarFormulario = false;
    this.nuevaCirugia = '';
    this.fechaCirugia = null;
  }

  guardarCambios(): void {
    if (!this.mascota?.nombre?.trim() || !this.mascota?.especie?.trim()) {
      alert('Por favor completá nombre y especie');
      return;
    }

    this.mascotaActualizada.emit(this.mascota);
    this.modoEdicion = false;
  }

  agregarCirugia(): void {
    if (!this.nuevaCirugia.trim() || !this.fechaCirugia) {
      alert('Completá nombre y fecha de la cirugía');
      return;
    }

    const nueva = {
      nombre: this.nuevaCirugia,
      fecha: this.fechaCirugia
    };

    if (!this.mascota.cirugias) {
      this.mascota.cirugias = [];
    }

    this.mascota.cirugias.push(nueva);
    this.nuevaCirugia = '';
    this.fechaCirugia = null;
    this.mostrarFormulario = false;
  }
}




