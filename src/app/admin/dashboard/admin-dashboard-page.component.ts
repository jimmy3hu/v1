import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-admin-dashboard-page',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './admin-dashboard-page.component.html',
  styleUrls: ['./admin-dashboard-page.component.css']
})
export class AdminDashboardPageComponent {
  resumen = {
    'Total de usuarios': 128,
    'Mascotas registradas': 342,
    'Consultas activas': 27,
    'Citas hoy': 12
  };
}

