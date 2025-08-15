import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-whatsapp-template',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './whatsapp-template.component.html',
  styleUrls: ['./whatsapp-template.component.css']
})
export class WhatsappTemplateComponent {
  telefono: string = '';
  plantilla: string = '';
  mensaje: string = '';

  chat: { texto: string; hora: string }[] = [];

  plantillasDisponibles: string[] = [
    'Recordatorio de cita',
    'Recordatorio de servicio',
  ];

  generarMensaje() {
    switch (this.plantilla) {
      case 'Recordatorio de cita':
        this.mensaje = 'Hola 🐾, te recordamos que tienes una cita programada en AmigoVet. ¡Te esperamos! 🐾';
        break;
      case 'Recordatorio de servicio':
        this.mensaje = 'Hola 🐾, te recordamos que el servicio solicitado en AmigoVet está listo. ¡Gracias por confiar en nosotros! 🐶💚';
        break;
      default:
        this.mensaje = '';
    }
  }

  enviarWhatsApp() {
    if (!this.telefono || !this.mensaje.trim()) return;

    this.chat.push({
      texto: 'WhatsApp enviado 🐾💚',
      hora: this.obtenerHoraActual()
    });

    this.plantilla = '';
    this.mensaje = '';
  }

  obtenerHoraActual(): string {
    const ahora = new Date();
    return ahora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}
