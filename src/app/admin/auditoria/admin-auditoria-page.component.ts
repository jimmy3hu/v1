import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-admin-auditoria-page',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './admin-auditoria-page.component.html',
  styleUrls: ['./admin-auditoria-page.component.css']
})
export class AdminAuditoriaPageComponent {
  auditorias = [
    { fecha: '2025-08-09', usuario: 'admin1', accion: 'UPDATE', entidad: 'Mascota' },
    { fecha: '2025-08-08', usuario: 'admin2', accion: 'DELETE', entidad: 'Cliente' },
    { fecha: '2025-08-07', usuario: 'admin3', accion: 'CREATE', entidad: 'Consulta' }
  ];
}

