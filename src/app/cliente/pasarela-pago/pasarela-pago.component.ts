import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../carrito/carritoservice';
import { carrito } from '../carrito/carrito.model';
import { FormularioTarjetaComponent } from '../formulario-tarjeta/formulario-tarjeta.component'; 

@Component({
  selector: 'app-pasarela-pago',
  standalone: true,
  imports: [CommonModule, FormularioTarjetaComponent],
  templateUrl: './pasarela-pago.component.html',
  styleUrls: ['./pasarela-pago.component.css']
})
export class PasarelaPagoComponent implements OnInit {
  carrito: carrito[] = [];
  mostrarToast = false;

  constructor(private carritoService: CarritoService) {}

  ngOnInit(): void {
    this.carritoService.carrito$.subscribe(data => {
      this.carrito = data;
    });
  }

  calcularTotal(): number {
    return this.carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
  }

  confirmarPago(): void {
    this.mostrarToast = false;

    // Simulación de procesamiento
    setTimeout(() => {
      this.mostrarToast = true;

      // Ocultar el toast después de 3 segundos
      setTimeout(() => {
        this.mostrarToast = false;
        this.carritoService.limpiar(); // opcional: limpiar carrito
      }, 3000);
    }, 1500); // tiempo de “procesamiento”
  }
}


