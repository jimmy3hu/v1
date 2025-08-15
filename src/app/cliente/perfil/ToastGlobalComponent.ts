import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class MascotaContextService {
  private mensaje$ = new Subject<{ tipo: 'error' | 'exito', texto: string }>();
  mensajeObservable = this.mensaje$.asObservable();

  emitirMensaje(tipo: 'error' | 'exito', texto: string) {
    this.mensaje$.next({ tipo, texto });
  }
}
