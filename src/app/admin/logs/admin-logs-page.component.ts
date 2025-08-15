import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-admin-logs-page',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './admin-logs-page.component.html',
  styleUrls: ['./admin-logs-page.component.css']
})
export class AdminLogsPageComponent {
  logs = [
    { fecha: '2025-08-09 08:00', descripcion: 'Inicio de sesión exitoso - admin1' },
    { fecha: '2025-08-08 17:45', descripcion: 'Actualización de perfil - cliente23' },
    { fecha: '2025-08-08 12:30', descripcion: 'Eliminación de mascota - admin2' }
  ];
}

