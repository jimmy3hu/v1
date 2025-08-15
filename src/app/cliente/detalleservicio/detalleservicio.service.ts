import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServicioService {
  private servicios: any[] = [];

  private nombreServicio$ = new BehaviorSubject<string>('');
  nombreServicioObservable = this.nombreServicio$.asObservable();

  setServicios(servicios: any[]): void {
    this.servicios = servicios;
  }

  getServicioPorId(id: number): any {
    return this.servicios.find(s => s.id === id);
  }

  setNombreServicio(nombre: string): void {
    this.nombreServicio$.next(nombre);
  }
}

