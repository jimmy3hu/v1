import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PasarelaService } from '../pasarela-pago/pasarela.service';

@Component({
  selector: 'app-formulario-tarjeta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-tarjeta.component.html',
  styleUrls: ['./formulario-tarjeta.component.css']
})
export class FormularioTarjetaComponent {
  constructor(private pasarelaService: PasarelaService) {}

  // 🧠 Datos del formulario
  nombre = '';
  numero = '';
  expiracion = '';
  cvv = '';
  confirmar = false;

  // 🎯 Estados visuales
  procesando = false;
  mostrarToast = false;
  mostrarQr = false;

  // 🎨 Iconos y QR
  iconoTarjeta: string | null = null;
  qrYapePlin = './../../../assets/images/qrcode.png';

  // 💬 Feedback emocional
  toastMensaje = '';
  toastTipo: 'success' | 'error' = 'success';

  // ✅ Confirmar pago con validación emocional y simulación de pasarela
  confirmarPago(): void {
    if (!this.formularioValido()) {
      this.toastMensaje = 'Por favor completa todos los campos y confirma el pago 💙';
      this.toastTipo = 'error';
      this.mostrarToast = true;
      this.ocultarToastConDelay();
      return;
    }

    this.procesando = true;

    const datosPago = {
      nombre: this.nombre,
      numero: this.numeroSanitizado,
      expiracion: this.expiracion,
      cvv: this.cvv,
      monto: 66.5,
      productos: ['producto1', 'producto2', 'producto3'] // simulado
    };

    this.pasarelaService.procesarPago(datosPago).subscribe({
      next: () => {
        this.procesando = false;
        this.toastMensaje = '¡Pago exitoso! 🐾 Gracias por confiar en AmigoVet.';
        this.toastTipo = 'success';
        this.mostrarToast = true;

        this.limpiarFormulario();
        this.vaciarCarrito();
        this.ocultarToastConDelay();
      },
      error: () => {
        this.procesando = false;
        this.toastMensaje = 'Pago rechazado por la pasarela 💔';
        this.toastTipo = 'error';
        this.mostrarToast = true;
        this.ocultarToastConDelay();
      }
    });
  }

  // 🧪 Validación modular del formulario
  private formularioValido(): boolean {
    return !!(this.nombre && this.numero && this.expiracion && this.cvv && this.confirmar);
  }

  // 💳 Detectar tipo de tarjeta por prefijo
  detectarTipoTarjeta(): void {
    const numeroSanitizado = this.numeroSanitizado;

    if (/^4/.test(numeroSanitizado)) {
      this.iconoTarjeta = './../../../assets/images/visa.svg';
    } else if (/^5[1-5]/.test(numeroSanitizado)) {
      this.iconoTarjeta = './../../../assets/images/mastercard.svg';
    } else if (/^3[47]/.test(numeroSanitizado)) {
      this.iconoTarjeta = './../../../assets/images/amex.svg';
    } else if (/^36|^38/.test(numeroSanitizado)) {
      this.iconoTarjeta = './../../../assets/images/diners.svg';
    } else {
      this.iconoTarjeta = null;
    }
  }

  // 📅 Formatear fecha de expiración como MM/AA
  formatearExpiracion(): void {
    const valor = this.expiracion.replace(/\D/g, '').slice(0, 4);
    if (valor.length >= 2) {
      this.expiracion = valor.slice(0, 2) + '/' + valor.slice(2);
    }
  }

  // 📱 Mostrar QR para Yape/Plin
  mostrarQR(): void {
    if (!this.mostrarQr) {
      this.mostrarQr = true;
    }
  }

  // ⏳ Ocultar toast después de unos segundos
  private ocultarToastConDelay(): void {
    setTimeout(() => {
      this.mostrarToast = false;
    }, 3000);
  }

  // 🧹 Limpiar formulario tras pago
  private limpiarFormulario(): void {
    this.nombre = '';
    this.numero = '';
    this.expiracion = '';
    this.cvv = '';
    this.confirmar = false;
    this.iconoTarjeta = null;
    this.mostrarQr = false;
  }

  // 🧹 Vaciar carrito simulado
  private vaciarCarrito(): void {
    console.log('🧹 Carrito vaciado');
    // Aquí puedes emitir evento o llamar a tu servicio real
  }

  // 🔍 Obtener número sin espacios
  get numeroSanitizado(): string {
    return this.numero.replace(/\s+/g, '');
  }
}





