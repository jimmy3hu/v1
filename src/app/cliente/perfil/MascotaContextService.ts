import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Mascota } from '../perfil/secciones/mascota.model';


@Injectable({ providedIn: 'root' })
export class MascotaContextService {
  private mascotaActiva = new BehaviorSubject<Mascota | null>(null);
  mascota$ = this.mascotaActiva.asObservable();

  setMascota(m: Mascota) {
    this.mascotaActiva.next(m);
  }
}
