import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  standalone: true,
  selector: 'app-admin-perfil-page',
  templateUrl: './admin-perfil-page.component.html',
  styleUrls: ['./admin-perfil-page.component.css'],
  imports: [
    CommonModule,
    FormsModule,
    NgbModalModule,
    DatePipe // ✅ para usar el pipe 'date'
  ]
})
export class AdminPerfilPageComponent {
  log = {
    fecha: new Date(),
    usuario: 'admin',
    accion: 'Cambio de contraseña'
  };

  rolSeleccionado: string = '';

  abrirCambioContrasena(): void {
    console.log('Abrir modal de cambio de contraseña');
    
  }
}



