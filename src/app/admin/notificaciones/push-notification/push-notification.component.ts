import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-push-notification',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './push-notification.component.html',
  styleUrls: ['./push-notification.component.css']
})
export class PushNotificationComponent {
  titulo: string = '';
  mensaje: string = '';
  segmento: string = '';
  mensajeToast: string | null = null;

  presets = [
    {
      segmento: 'promocion',
      nombre: 'Promoción general',
      emoji: '🎉',
      titulo: '¡Descuento especial para Luna!',
      mensaje: 'Solo por hoy: 20% en baño y corte 🐶💚'
    },
    {
      segmento: 'descuento',
      nombre: 'Descuento en productos',
      emoji: '🛍️',
      titulo: '¡Oferta exclusiva!',
      mensaje: 'Obtén 15% en antipulgas hasta el viernes 🐾'
    },
    {
      segmento: 'recordatorio',
      nombre: 'Recordatorio de cita',
      emoji: '⏰',
      titulo: 'Recordatorio de visita',
      mensaje: 'No olvides la cita de Luna mañana a las 10am 🐶'
    },
    {
      segmento: 'postConsulta',
      nombre: 'Seguimiento post consulta',
      emoji: '💌',
      titulo: '¿Cómo sigue Luna?',
      mensaje: 'Esperamos que se recupere pronto. ¿Necesitas ayuda? 🐾'
    }
  ];

  seleccionarPreset(preset: any) {
    this.segmento = preset.segmento;
    this.titulo = preset.titulo;
    this.mensaje = preset.mensaje;
  }

  enviarPush() {
    const tituloValido = this.titulo?.trim().length > 0;
    const mensajeValido = this.mensaje?.trim().length > 0;
    const segmentoValido = !!this.segmento;

    if (!tituloValido || !mensajeValido || !segmentoValido) {
      this.mostrarToast('Completa todos los campos para enviar Push 🐾');
      return;
    }

    const payload = {
      titulo: this.titulo.trim(),
      mensaje: this.mensaje.trim(),
      segmento: this.segmento.trim()
    };

    console.log('📦 Push enviado:', payload);
    this.mostrarToast('Push enviado con éxito ✅');

    // 🧹 Limpieza visual
    this.titulo = '';
    this.mensaje = '';
    this.segmento = '';
  }

  mostrarToast(mensaje: string) {
    this.mensajeToast = mensaje;
    setTimeout(() => this.mensajeToast = null, 3000);
  }
}


