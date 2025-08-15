import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-usuarios-page',
  standalone: true,
  templateUrl: './admin-usuarios-page.component.html',
  styleUrls: ['./admin-usuarios-page.component.css'],
  imports: [CommonModule, FormsModule]
})
export class AdminUsuariosPageComponent implements OnInit {
  emailUsuario = '';
  nuevoRol: 'admin' | 'usuario' = 'usuario';

  notificaciones = [
    { id: 1, mensaje: 'Usuario creado', leido: false },
    { id: 2, mensaje: 'Rol actualizado', leido: false }
  ];

  ngOnInit(): void {
    console.log('AdminUsuariosPageComponent inicializado');
  }

  asignarRol(): void {
    console.log(`Asignando rol ${this.nuevoRol} a ${this.emailUsuario}`);
    // Aquí podrías llamar a un servicio para actualizar el rol
  }

  marcarLeido(id: number): void {
    const noti = this.notificaciones.find(n => n.id === id);
    if (noti) {
      noti.leido = true;
      console.log(`Notificación ${id} marcada como leída`);
    }
  }
}

