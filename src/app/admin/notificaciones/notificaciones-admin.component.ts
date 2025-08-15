import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ← Habilita *ngFor, *ngIf, pipes

@Component({
  selector: 'app-notificacionesadmin',
  standalone: true,
  imports: [CommonModule], // ← Importación necesaria para directivas estructurales
  templateUrl: './notificaciones-admin.component.html',
  styleUrls: ['./notificaciones-admin.component.css']
})
export class NotificacionesAdminComponent {
  templatesEmail = [
    { nombre: 'Bienvenida', asunto: '¡Gracias por registrarte en AmigoVet!' },
    { nombre: 'Recordatorio', asunto: 'Tu cita está programada para mañana.' }
  ];

  templatesPush = [
    { titulo: 'Nueva promoción', mensaje: 'Consulta gratuita este fin de semana.' },
    { titulo: 'Actualización', mensaje: 'Tu perfil ha sido actualizado con éxito.' }
  ];

  templatesWhatsapp = [
    { mensaje: 'Hola {{nombre}}, tu cita está confirmada para el {{fecha}}.' },
    { mensaje: 'Gracias por visitar AmigoVet. ¿Cómo estuvo la atención?' }
  ];
}

