import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-email-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './email-template.component.html',
  styleUrls: ['./email-template.component.css']
})
export class EmailPanelComponent implements OnInit {
  // 🧠 Plantillas disponibles
  plantillasCorreo = [
    { nombre: 'Consulta', mensaje: 'No olvides tu consulta registrada 🐾' },
    { nombre: 'Recordatorio', mensaje: 'Te esperamos mañana a las 10am 🐶' },
    { nombre: 'Seguimiento', mensaje: '¿Necesitas ayuda post consulta? 🐕' }
  ];

  // 🎯 Estado reactivo
  plantillaCorreoSeleccionada = this.plantillasCorreo[0];
  emailDestino: string = '';
  asuntoCorreo: string = '';
  mensajeCorreo: string = '';

  // 🚀 Inicialización emocional
  ngOnInit(): void {
    this.actualizarContenidoDesdePlantilla(this.plantillaCorreoSeleccionada);
  }

  // 🔄 Cambio de plantilla
  seleccionarPlantillaCorreo(plantilla: { nombre: string; mensaje: string }): void {
    this.actualizarContenidoDesdePlantilla(plantilla);
  }

  // 🧩 Sincroniza asunto y mensaje
  private actualizarContenidoDesdePlantilla(plantilla: { nombre: string; mensaje: string }): void {
    this.asuntoCorreo = plantilla.nombre;
    this.mensajeCorreo = plantilla.mensaje;
  }

  // 📤 Envío validado
  enviarCorreo(): void {
    if (!this.emailDestino || !this.asuntoCorreo || !this.mensajeCorreo) return;

    // Aquí va tu lógica real de envío (servicio, API, etc.)
    console.log('📨 Correo enviado a:', this.emailDestino);
    console.log('🧠 Asunto:', this.asuntoCorreo);
    console.log('💬 Mensaje:', this.mensajeCorreo);
  }
}
