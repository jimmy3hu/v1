import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { NewUserService } from '../../core/services/new-user/new-user.service';
import { ServicioService } from '../../cliente/detalleservicio/detalleservicio.service';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './admin-servicios-page.component.html',
  styleUrls: ['./admin-servicios-page.component.css']
})
export class ServiciosAdminComponent implements OnInit {

  users: any[] = [];
  servicios: any[] = [];

  constructor(
    private newUserService: NewUserService,
    private router: Router,
    private servicioService: ServicioService
  ) {}

  ngOnInit(): void {
    this.servicios = [
      {
        id: 1,
        nombre: 'Baño medicado y corte',
        descripcion: 'Limpieza profunda con productos especiales para piel sensible y corte estético. También contamos con Shamputerapia: baños hipoalergénicos, medicados y tratamientos capilares.',
        precio: 60,
        duracion: 45,
        imagen: 'assets/images/baño.png'
      },
      {
        id: 2,
        nombre: 'Antipulgas y desparasitación',
        descripcion: 'Tratamiento externo e interno contra parásitos. Desparasitar de forma interna y externa a tu mascota es la manera más fácil de cuidar la salud de tu mascota y proteger a toda tu familia.',
        precio: 50,
        duracion: 30,
        imagen: 'assets/images/antipulgas.png'
      },
      {
        id: 3,
        nombre: 'Descartes y laboratorio',
        descripcion: 'Pruebas clínicas y análisis para diagnóstico veterinario. Los exámenes de laboratorio son fundamentales en muchos casos, ya que nos permiten comprender mejor lo que sucede con la salud de las mascotas.',
        precio: 90,
        duracion: 60,
        imagen: 'assets/images/laboratorio.png'
      },
      {
        id: 4,
        nombre: 'Consultas médicas',
        descripcion: 'Evaluación veterinaria general con orientación profesional. Una consulta veterinaria permite detectar problemas de salud en sus primeras etapas o manejar eficazmente enfermedades crónicas.',
        precio: 40,
        duracion: 20,
        imagen: 'assets/images/consulta.jpg'
      },
      {
        id: 5,
        nombre: 'Vacunación',
        descripcion: 'Aplicación de vacunas esenciales según protocolo veterinario. Vacunar a tu mascota es esencial para prevenir enfermedades graves.',
        precio: 45,
        duracion: 15,
        imagen: 'assets/images/vacunacion.png'
      },
      {
        id: 6,
        nombre: 'Esterilización y castración',
        descripcion: 'Procedimiento quirúrgico con monitoreo postoperatorio. La esterilización y castración son fundamentales para garantizar la salud y bienestar general de tu mascota.',
        precio: 150,
        duracion: 90,
        imagen: 'assets/images/esterilizacion.png'
      },
      {
        id: 7,
        nombre: 'Radiografía y ecografía',
        descripcion: 'Diagnóstico por imagen de estructuras internas. Diagnóstico preciso y rápido para evaluar huesos, órganos y tejidos internos sin molestias. Ideal para detectar fracturas, cuerpos extraños o enfermedades ocultas.',
        precio: 120,
        duracion: 40,
        imagen: 'assets/images/radiografia.png'
      },
      {
        id: 8,
        nombre: 'Cardiología',
        descripcion: 'Evaluación y control del sistema cardiovascular. Evaluación de estructura y función cardiológica mediante exámenes como electrocardiografía, ecocardiografía, medición de presión arterial, entre otros.',
        precio: 100,
        duracion: 30,
        imagen: 'assets/images/cardiologia.png'
      },
      {
        id: 9,
        nombre: 'Profilaxis dental',
        descripcion: 'Limpieza dental completa con sedación y revisión oral. Una profilaxis dental regular es esencial para la salud bucal y general de tu mascota.',
        precio: 80,
        duracion: 40,
        imagen: 'assets/images/dental.png'
      },
      {
        id: 10,
        nombre: 'Movilidad para recojo',
        descripcion: 'Servicio de transporte para mascotas dentro de la ciudad. Transporte seguro y cómodo para tu mascota desde casa a la veterinaria, con atención cálida en cada trayecto. Ideal para citas, urgencias o comodidad familiar.',
        precio: 20,
        duracion: 15,
        imagen: 'assets/images/movilidad.png'
      },
      {
        id: 11,
        nombre: 'Internamientos',
        descripcion: 'Cuidado especializado para cada mascota. En nuestra clínica, ofrecemos servicios de internamiento especializados para felinos y caninos.',
        precio: 20,
        duracion: 15,
        imagen: 'assets/images/internamientos.png'
      },
      {
        id: 12,
        nombre: 'Nutrición',
        descripcion: 'Servicio enfocado en realizar una dieta equilibrada que garantice la buena salud de la mascota. Planes alimenticios personalizados para una dieta balanceada que cuide la salud y bienestar de tu mascota.',
        precio: 20,
        duracion: 15,
        imagen: 'assets/images/nutricion.png'
      }
    ];

    this.servicioService.setServicios(this.servicios);

    this.newUserService.getUsers().subscribe(data => {
      this.users = data.customers;
    });
  }

  verServicio(id: number): void {
    this.router.navigate(['/servicio', id]);
  }

  registrarCita(id: number): void {
    this.router.navigate(['/registrar-cita', id]);
  }

  trackById(index: number, item: any): number {
    return item.id;
  }
}



