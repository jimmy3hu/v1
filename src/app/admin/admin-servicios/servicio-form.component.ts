import { Component, Input, OnInit } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MiServicio } from '../../core/services/mi-servicio.service'; // Ajusta la ruta si es necesario

@Component({
  selector: 'app-servicio-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './servicio-form.component.html',
  styleUrls: ['./servicio-form.component.css']
})
export class ServicioFormComponent implements OnInit {

  @Input() modoEdicion: boolean = false;
  @Input() servicio: any = {
    id: null, // necesario para actualizar
    nombre: '',
    descripcion: '',
    precio: null,
    duracion: null,
    imagen: ''
  };

  constructor(
    private miServicio: MiServicio,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Si estás en modo edición, el servicio vendrá precargado desde el padre
  }

  guardarServicio(): void {
    if (this.modoEdicion && this.servicio.id) {
      this.miServicio.actualizarServicio(this.servicio).subscribe(() => {
        this.router.navigate(['/admin/servicios']);
      });
    } else {
      this.miServicio.crearServicio(this.servicio).subscribe(() => {
        this.router.navigate(['/admin/servicios']);
      });
    }
  }
}

