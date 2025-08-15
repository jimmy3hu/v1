import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { carrito } from '../carrito/carrito.model';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private carritoSubject = new BehaviorSubject<carrito[]>([]);
  carrito$ = this.carritoSubject.asObservable();

  constructor() {
    const guardado = localStorage.getItem('carrito');
    if (guardado) {
      this.carritoSubject.next(JSON.parse(guardado));
    }

    this.carrito$.subscribe(carrito => {
      localStorage.setItem('carrito', JSON.stringify(carrito));
    });
  }

  agregar(producto: carrito): void {
    const actual = this.carritoSubject.getValue();
    const index = actual.findIndex(p => p.id === producto.id);

    if (index !== -1) {
      actual[index].cantidad += 1;
    } else {
      actual.push({ ...producto, cantidad: 1 });
    }

    this.carritoSubject.next([...actual]);
  }

  aumentar(id: number): void {
    const actual = this.carritoSubject.getValue();
    const index = actual.findIndex(p => p.id === id);
    if (index !== -1) {
      actual[index].cantidad += 1;
      this.carritoSubject.next([...actual]);
    }
  }

  reducir(id: number): void {
    const actual = this.carritoSubject.getValue();
    const index = actual.findIndex(p => p.id === id);

    if (index !== -1) {
      if (actual[index].cantidad > 1) {
        actual[index].cantidad -= 1;
      } else {
        this.eliminar(id);
        return;
      }
      this.carritoSubject.next([...actual]);
    }
  }

  eliminar(id: number): void {
    const actual = this.carritoSubject.getValue().filter(p => p.id !== id);
    this.carritoSubject.next(actual);
  }

  limpiar(): void {
    this.carritoSubject.next([]);
    localStorage.removeItem('carrito');
  }

  getTotal(): number {
    return this.carritoSubject.getValue()
      .reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  }

  getCarritoActual(): carrito[] {
    return this.carritoSubject.getValue();
  }
}

