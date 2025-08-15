import { Component, ViewChild, Output, EventEmitter, OnInit } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { NewUserService } from '../../core/services/new-user/new-user.service';
import { ReservaEmergencia } from './ReservaEmergencia.model';
import { Customer } from '../../core/models/customer/customer.model';
import { Mascota } from '../perfil/secciones/mascota.model';

@Component({
  selector: 'app-emergencia',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './emergencia.component.html',
  styleUrls: ['./emergencia.component.css']
})
export class EmergenciaComponent implements OnInit {
  @ViewChild('formulario') formulario!: NgForm;
  @Output() cerrarFormulario = new EventEmitter<void>();

  cargandoCita = false;
  reservaExitosa = false;
  limpiezaExitosa = false;

  estadoBurbuja = '¿Me ayudas a completar todo? 🐶';
  mensajeDecorativo = '¡Estoy aquí para ayudarte! 🐾';
  nombreReservaExitosa = '';

  cliente: Customer | null = null;

  reserva: ReservaEmergencia = {
    usuario_id: 0,
    mascota_id: 0,
    name: '',
    email: '',
    phone: '',
    address: '',
    pet: '',
    motivo: '',
    fecha: ''
  };

  constructor(private newUserService: NewUserService) {}

  ngOnInit(): void {
    this.newUserService.getClienteActual$().subscribe({
      next: (cliente) => {
        this.cliente = cliente;
        console.log('🧬 Cliente cargado:', cliente);
      }
    });
  }

  reservar(form: NgForm): void {
    if (form.invalid) {
      this.marcarControlesComoTocados(form);
      return;
    }

    this.iniciarProcesoReserva();

    const cliente: Customer | null = this.cliente;
    const usuarioId = cliente?.id ? Number(cliente.id) : 0;
    const mascotaId = cliente?.mascotas?.[0]?.id ? Number(cliente.mascotas[0].id) : 0;

    this.reserva = {
      usuario_id: usuarioId,
      mascota_id: mascotaId,
      name: this.reserva.name,
      email: this.reserva.email ?? '',
      phone: this.reserva.phone ?? '',
      address: this.reserva.address ?? '',
      pet: this.reserva.pet ?? '',
      motivo: this.reserva.motivo,
      fecha: new Date().toISOString()
    };

    console.log('🧾 Emergencia enviada:', this.reserva);

    this.newUserService.registrarEmergencia(this.reserva).subscribe({
      next: () => this.manejarExito(this.reserva),
      error: (err) => this.manejarError(err)
    });
  }

  private marcarControlesComoTocados(form: NgForm): void {
    Object.values(form.controls).forEach(control => {
      control.markAsTouched();

    });
  }

  private iniciarProcesoReserva(): void {
    this.cargandoCita = true;
    this.estadoBurbuja = 'Procesando tu solicitud... ⏳';
    this.mensajeDecorativo = 'Un momento por favor 🐾';
  }

  private manejarExito(data: ReservaEmergencia): void {
    setTimeout(() => {
      this.cargandoCita = false;
      this.reservaExitosa = true;
      this.nombreReservaExitosa = this.capitalizarNombre(data.name);
      this.actualizarMensajesExito(data.pet ?? '');
      this.limpiarFormulario();
      this.mostrarConfirmacionLimpieza();
    }, 1500);
  }

  private actualizarMensajesExito(tipoMascota: string): void {
    const emoji = this.obtenerEmoji(tipoMascota);
    this.estadoBurbuja = `¡Reserva realizada con éxito, ${this.nombreReservaExitosa}! ${emoji}`;
    this.mensajeDecorativo = '¡Gracias por confiar en nosotros! 🐾';
  }

  private limpiarFormulario(): void {
    this.reserva = {
      usuario_id: 0,
      mascota_id: 0,
      name: '',
      email: '',
      phone: '',
      address: '',
      pet: '',
      motivo: '',
      fecha: ''
    };


    this.formulario.resetForm(this.reserva);

    
    setTimeout(() => {
      document.querySelectorAll('input, select, textarea').forEach((campo: any) => {
        campo.setAttribute('autocomplete', 'off');
        campo.value = '';
        campo.blur();
      });
    }, 0);
  }

  private mostrarConfirmacionLimpieza(): void {
    setTimeout(() => {
      this.limpiezaExitosa = true;
      this.estadoBurbuja = '¡Todo limpio y listo para una nueva aventura! 🧼🐶';
      this.mensajeDecorativo = '¡Gracias por ayudarme a dejar todo impecable! 🐾';

      setTimeout(() => {
        this.resetearEstados();
        this.cerrarFormulario.emit(); 
      }, 3000);
    }, 0);
  }

  private resetearEstados(): void {
    this.limpiezaExitosa = false;
    this.reservaExitosa = false;
    this.nombreReservaExitosa = '';
    this.estadoBurbuja = '¿Me ayudas a completar todo? 🐶';
    this.mensajeDecorativo = '¡Estoy aquí para ayudarte! 🐾';
  }

  private manejarError(err: any): void {
    console.error('🚨 Error al registrar la reserva:', err);
    this.cargandoCita = false;
    this.estadoBurbuja = '¡Ups! Algo salió mal 😢';
    this.mensajeDecorativo = 'Intenta nuevamente por favor 🐾';
    alert('Ocurrió un error al registrar la reserva. Intenta nuevamente.');
  }

  actualizarEstadoBurbuja(): void {
    if (this.reservaExitosa && this.nombreReservaExitosa) return;

    const { name, email, phone, address, pet, motivo } = this.reserva;
    const camposCompletos = name && email && phone && address && pet && motivo;
    const hayContenido = name || email || phone || address || pet || motivo;
    const emoji = this.obtenerEmoji(pet ?? '');

    if (camposCompletos) {
      this.estadoBurbuja = `¡Perfecto! Vamos a registrarlo ${emoji}`;
      this.mensajeDecorativo = '¡Todo listo para registrar! 🐾';
    } else if (hayContenido) {
      this.estadoBurbuja = `¡Ya casi está listo! ${emoji}`;
      this.mensajeDecorativo = '¡Ya casi está listo! 🐾';
    } else {
      this.estadoBurbuja = `¿Me ayudas a completar todo? ${emoji}`;
      this.mensajeDecorativo = '¡Estoy aquí para ayudarte! 🐾';
    }
  }

  capitalizarNombre(nombre: string | undefined | null): string {
    if (!nombre) return '';
    return nombre
      .trim()
      .replace(/\s+/g, ' ')
      .split(' ')
      .map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
      .join(' ');
  }

  obtenerEmoji(pet: string): string {
    if (!pet) return '🐶';
    switch (pet.toLowerCase()) {
      case 'perro': return '🐶';
      case 'gato': return '🐱';
      case 'otro': return '🐾';
      default: return '🐶';
    }
  }
}

