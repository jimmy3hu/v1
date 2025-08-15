import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';

// 🧩 Secciones internas
import { PerfilUsuarioComponent } from './secciones/perfil-usuario/perfil-usuario.component';
import { MascotasListComponent } from './secciones/mascotas-list/mascotas-list.component';
import { VacunasPanelComponent } from './secciones/vacunas-panel/vacunas-panel.component';
import { ExamenesPanelComponent } from './secciones/examenes-panel/examenes-panel.component';
import { CirugiasPanelComponent } from './secciones/cirugias-panel/cirugias-panel.component';
import { FormularioMascotaComponent } from './secciones/formulario-mascota/formulario-mascota.component';
import { TratamientosPanelComponent } from './secciones/tratamientos-panel/tratamientos-panel.component';

// 🧠 Servicios y modelos
import { NewUserService } from '../../core/services/new-user/new-user.service';
import { Customer } from '../../core/models/customer/customer.model';
import { Usuario } from './secciones/perfil-usuario/usuario.model';
import { Mascota } from '../perfil/secciones/mascota.model';
import { Vacuna } from './secciones/vacunas-panel/vacunas.model';
import { Tratamiento } from './secciones/tratamientos-panel/tratamiento.model';
import { take } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatIconModule,
    PerfilUsuarioComponent,
    MascotasListComponent,
    VacunasPanelComponent,
    ExamenesPanelComponent,
    CirugiasPanelComponent,
    FormularioMascotaComponent,
    TratamientosPanelComponent
  ],
  templateUrl: './perfil-page.component.html',
  styleUrls: ['./perfil-page.component.css']
})
export class PerfilPageComponent implements OnInit {
  usuario: Usuario = {
    nombre: '',
    correo: '',
    telefono: '',
    direccion: '',
    fechaNacimiento: '',
    dni: '',
    estadoCivil: '',
    fotoUrl: ''
  };

  mascotas: Mascota[] = [];
  mascotaSeleccionada?: Mascota;
  modoEdicion: boolean = false;

  tratamientoSeleccionado?: Tratamiento;
  modoEdicionTratamiento: boolean = false;

  constructor(
    private newUserService: NewUserService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    if (this.authService.requiereCambio()) {
      this.router.navigate(['/cambiar-contraseña']);
      return;
    }

    this.newUserService.getClienteActual$()
      .pipe(take(1))
      .subscribe(cliente => {
        if (cliente) {
          this.usuario = this.mapearCustomerAUsuario(cliente);
          const mascotasIniciales = cliente.mascotas ?? [];
          const mascotasConVacunas = this.integrarVacunasSugeridas(mascotasIniciales);
          this.mascotas = this.normalizarMascotas(mascotasConVacunas);
        }
      });
  }

  private mapearCustomerAUsuario(cliente: Customer): Usuario {
    return {
      nombre: cliente.name ?? '',
      correo: cliente.email ?? '',
      telefono: cliente.phone ?? '',
      direccion: cliente.address ?? '',
      fechaNacimiento: cliente.birthDate ?? '',
      dni: cliente.documentId ?? '',
      estadoCivil: cliente.maritalStatus ?? '',
      fotoUrl: cliente.photoUrl ?? ''
    };
  }

  private obtenerVacunasSugeridasPorSistema(mascotaId: string): Vacuna[] {
    return [
      {
        nombre: 'Rabia',
        fecha: new Date(),
        aplicada: false,
        origen: 'sistema',
        observaciones: 'Recomendada por el veterinario en cita del 2/08'
      },
      {
        nombre: 'Parvovirus',
        fecha: new Date(),
        aplicada: false,
        origen: 'sistema'
      }
    ];
  }

  private integrarVacunasSugeridas(mascotas: Mascota[]): Mascota[] {
    return mascotas.map(mascota => {
      const sugeridas = this.obtenerVacunasSugeridasPorSistema(mascota.id);
      const actuales = mascota.vacunas ?? [];
      const nuevas = sugeridas.filter(v =>
        !actuales.some(a => a.nombre === v.nombre)
      );
      return {
        ...mascota,
        vacunas: [...actuales, ...nuevas]
      };
    });
  }

  private normalizarMascotas(mascotas: Mascota[]): Mascota[] {
    return mascotas.map(m => ({
      ...m,
      cirugias: m.cirugias ?? [],
      tratamientos: m.tratamientos ?? [],
      mostrarFormulario: false,
      nuevaCirugia: undefined,
      fechaCirugia: undefined
    }));
  }

  get saludoPersonalizado(): string {
    const nombre = this.usuario?.nombre?.trim();
    const esAdmin = this.authService.esAdmin();
    return nombre
      ? esAdmin
        ? `👑 Bienvenida, administradora ${nombre}.`
        : `👋 Hola, ${nombre}. ¡Qué gusto tenerte aquí!`
      : `👋 ¡Qué gusto tenerte aquí!`;
  }

  habilitarEdicion(): void {
    this.modoEdicion = true;
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.mascotaSeleccionada = undefined;
  }

  guardarCambios(usuarioActualizado: Usuario): void {
    this.usuario = { ...usuarioActualizado };
    this.modoEdicion = false;
  }

  agregarMascota(nuevaMascota: Mascota): void {
    const normalizada = this.normalizarMascotas([nuevaMascota])[0];
    this.mascotas = [...this.mascotas, normalizada];
  }

  editarMascota(mascota: Mascota): void {
    this.mascotaSeleccionada = mascota;
    this.modoEdicion = true;
  }

  guardarMascotaEditada(mascotaActualizada: Mascota): void {
    this.mascotas = this.mascotas.map(m =>
      m.id === mascotaActualizada.id ? mascotaActualizada : m
    );
    this.modoEdicion = false;
    this.mascotaSeleccionada = undefined;
  }

  editarTratamiento(tratamiento: Tratamiento): void {
    this.tratamientoSeleccionado = tratamiento;
    this.modoEdicionTratamiento = true;
  }

  cancelarEdicionTratamiento(): void {
    this.tratamientoSeleccionado = undefined;
    this.modoEdicionTratamiento = false;
  }

  guardarTratamientoEditado(tratamientoActualizado: Tratamiento): void {
    this.mascotas = this.mascotas.map(m => {
      if (m.id === tratamientoActualizado.mascotaId) {
        const actualizados = m.tratamientos?.map(t =>
          t.id === tratamientoActualizado.id ? tratamientoActualizado : t
        ) ?? [];
        return { ...m, tratamientos: actualizados };
      }
      return m;
    });
    this.cancelarEdicionTratamiento();
  }

  agregarTratamiento(nuevoTratamiento: Tratamiento): void {
    this.mascotas = this.mascotas.map(m => {
      if (m.id === nuevoTratamiento.mascotaId) {
        const actuales = m.tratamientos ?? [];
        return { ...m, tratamientos: [...actuales, nuevoTratamiento] };
      }
      return m;
    });
  }
}


