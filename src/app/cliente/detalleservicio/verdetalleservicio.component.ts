import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ServicioService } from './detalleservicio.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ver-servicio',
  standalone: true,
  templateUrl: './verdetalleservicio.component.html',
  styleUrls: ['./verdetalleservicio.component.css'],
  imports: [CommonModule],
})
export class VerServicioComponent {
  servicio: any;
  veterinario: any;

  veterinarios = [
    {
      nombre: 'Dra. Lucía Ramírez',
      especialidad: 'Medicina general para mascotas',
      experiencia: 11,
      foto: 'assets/images/lucia.png'
    },
    {
      nombre: 'Dr. Mateo Ríos',
      especialidad: 'Cirugía y rehabilitación',
      experiencia: 7,
      foto: 'assets/images/mateo.png'
    },
    {
      nombre: 'Dra. Camila Ortega',
      especialidad: 'Dermatología y bienestar animal',
      experiencia: 8,
      foto: 'assets/images/camila.png'
    },
    {
      nombre: 'Dr. Esteban Núñez',
      especialidad: 'Urgencias y cuidados intensivos',
      experiencia: 10,
      foto: 'assets/images/esteban.png'
    },
    {
      nombre: 'Dr. Luis Mendoza',
      especialidad: 'Recogida de mascotas',
      experiencia: 12,
      foto: 'assets/images/luis.png'
    },
    {
      nombre: 'Dra. Sofía Torres',
      especialidad: 'Estética y piel sensible para mascotas',
      experiencia: 6,
      foto: 'assets/images/sofia.png'
    },
    {
      nombre: 'Dr. Carlos García',
      especialidad: 'Diagnóstico por imagen y cuidados intensivos',
      experiencia: 10,
      foto: 'assets/images/carlos.png'
    },
    {
      nombre: 'Dr. Juan Pérez',
      especialidad: 'Internamientos y seguimiento clínico',
      experiencia: 9,
      foto: 'assets/images/juan.png'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private servicioService: ServicioService
  ) {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.servicio = this.servicioService.getServicioPorId(id);

    if (this.servicio) {
      this.veterinario = this.asignarVeterinarioPorEspecialidad(this.servicio.nombre);
      this.servicioService.setNombreServicio(this.servicio.nombre);
    }
  }

  asignarVeterinarioPorEspecialidad(servicioNombre: string): any {
    const asignaciones: { [key: string]: string[] } = {
      'Baño medicado y corte': ['Estética', 'piel sensible'],
      'Antipulgas y desparasitación': ['Dermatología'],
      'Descartes y laboratorio': ['Diagnóstico', 'intensivos'],
      'Consultas médicas': ['Medicina general'],
      'Vacunación': ['Medicina general'],
      'Esterilización y castración': ['Cirugía'],
      'Radiografía y ecografía': ['Diagnóstico'],
      'Cardiología': ['Rehabilitación'],
      'Profilaxis dental': ['Estética'],
      'Movilidad para recojo': ['Recogida'],
      'Internamientos': ['Internamientos'],
      'Nutrición': ['Medicina general']
    };

    const palabrasClave = asignaciones[servicioNombre] || [];
    const candidatos = this.veterinarios.filter(v =>
      palabrasClave.some(palabra =>
        v.especialidad.toLowerCase().includes(palabra.toLowerCase())
      )
    );

    if (candidatos.length === 0) return this.veterinarios[0];
    if (candidatos.length === 1) return candidatos[0];

    return candidatos[Math.floor(Math.random() * candidatos.length)];
  }

  regresar(): void {
    this.router.navigate(['/cliente/servicios']);
  }
}





