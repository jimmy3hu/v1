import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota, Examen } from '../mascota.model';

@Component({
  selector: 'app-examenes-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './examenes-panel.component.html',
  styleUrls: ['./examenes-panel.component.css']
})
export class ExamenesPanelComponent {
  @Input() mascotas: Mascota[] = [];

  mascotaMostrandoFormulario?: string;

  nuevoExamen: Examen = {
    tipo: '',
    fecha: new Date(),
    resultado: '',
    observaciones: ''
  };

  // ✅ Fecha mínima para el input de tipo date
  hoy: string = new Date().toISOString().split('T')[0];

  // ✅ Lista sugerida de exámenes (modular, editable, reutilizable)
  examenesSugeridos: string[] = [
    'Hemograma',
    'Perfil lipídico',
    'Glucosa',
    'Raspado cutáneo',
    'Cultivo fúngico',
    'Coprológico',
    'Ecografía abdominal',
    'Electrocardiograma',
    'Ecocardiograma',
    'Fondo de ojo',
    'Test de Schirmer',
    'T4 libre',
    'Cortisol',
    'Prueba de ACTH',
    'Radiografía',
    'Ecografía',
    'TAC'
  ];

  tieneExamenes(mascota: Mascota): boolean {
    return Array.isArray(mascota.examenes) && mascota.examenes.length > 0;
  }

  abrirFormulario(mascota: Mascota): void {
    this.mascotaMostrandoFormulario = mascota.id;
    this.nuevoExamen = {
      tipo: '',
      fecha: new Date(),
      resultado: '',
      observaciones: ''
    };
  }

  cerrarFormulario(): void {
    this.mascotaMostrandoFormulario = undefined;
  }

  guardarExamen(mascota: Mascota): void {
    if (!this.nuevoExamen.tipo.trim()) return;

    if (!mascota.examenes) mascota.examenes = [];

    mascota.examenes = [
      ...mascota.examenes,
      {
        ...this.nuevoExamen,
        observaciones: this.nuevoExamen.observaciones?.trim() || '🧪 Registrado manualmente'
      }
    ];

    this.cerrarFormulario();
  }

  verDetalleExamen(examen: Examen): void {
    console.log('🧪 Detalle del examen:', examen);
  }
}
