import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota } from '../mascota.model';

@Component({
  selector: 'app-cirugias-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cirugias-panel.component.html',
  styleUrls: ['./cirugias-panel.component.css']
})
export class CirugiasPanelComponent {
  @Input() mascotas: Mascota[] = [];

  // 🧠 Estado local por mascota (sin mutar el modelo)
  formularioActivo: { [id: string]: boolean } = {};
  nuevaCirugia: { [id: string]: string } = {};
  fechaCirugia: { [id: string]: Date | null } = {};

  readonly gruposCirugias = [
    {
      tipo: '🛡️ Preventivas',
      opciones: ['Esterilización (hembra)', 'Castración (macho)']
    },
    {
      tipo: '🦴 Ortopédicas',
      opciones: [
        'Reparación de fractura',
        'Reconstrucción de ligamento',
        'Corrección de luxación',
        'Displasia de cadera'
      ]
    },
    {
      tipo: '🧠 Neurológicas',
      opciones: ['Hernia discal', 'Cirugía por trauma craneal']
    },
    {
      tipo: '🧬 Tumores y masas',
      opciones: ['Extracción de tumor mamario', 'Mastocitoma', 'Lipoma', 'Melanoma']
    },
    {
      tipo: '👁️ Oculares',
      opciones: ['Cataratas', 'Glaucoma', 'Úlcera corneal', 'Entropión / Ectropión']
    },
    {
      tipo: '🩹 Heridas y piel',
      opciones: ['Tratamiento de herida profunda', 'Reconstrucción de piel']
    },
    {
      tipo: '🧪 Gastrointestinales',
      opciones: [
        'Obstrucción intestinal',
        'Torsión gástrica',
        'Hernia umbilical',
        'Hernia inguinal'
      ]
    },
    {
      tipo: '🫀 Torácicas y cardíacas',
      opciones: ['Derrame pleural', 'Cirugía cardíaca congénita']
    }
  ];

  /**
   * Verifica si la mascota tiene cirugías válidas registradas
   */
  tienecirugias(mascota: Mascota): boolean {
    return Array.isArray(mascota.cirugias) &&
          mascota.cirugias.some(c => c?.nombre && c?.fecha);
  }

  /**
   * Muestra el formulario de cirugía para una mascota específica
   */
  abrirFormularioCirugia(mascota: Mascota): void {
    this.formularioActivo[mascota.id] = true;
  }

  /**
   * Agrega una nueva cirugía a la mascota
   */
  agregarCirugia(mascota: Mascota): void {
    const id = mascota.id;
    const nombre = this.nuevaCirugia[id]?.trim();
    const fecha = this.fechaCirugia[id];

    if (!nombre || !fecha) {
      alert('Completá nombre y fecha de la cirugía');
      return;
    }

    const nueva = { nombre, fecha };

    if (!Array.isArray(mascota.cirugias)) {
      mascota.cirugias = [];
    }

    mascota.cirugias.push(nueva);

    // Limpiar estado local
    this.nuevaCirugia[id] = '';
    this.fechaCirugia[id] = null;
    this.formularioActivo[id] = false;
  }

  /**
   * Acción al ver detalle de cirugía
   */
  verDetalleCirugia(cirugia: { nombre: string; fecha: Date }): void {
    console.log('Detalle de cirugía:', cirugia);
    // Aquí podrías abrir un modal, navegar o mostrar un panel lateral
  }
}


