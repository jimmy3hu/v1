import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class PasarelaService {
  procesarPago(datos: any): Observable<{ exito: boolean }> {
    const pagoValido = datos.numero.startsWith('4') || datos.numero.startsWith('5');

    if (pagoValido) {
      return of({ exito: true }).pipe(delay(2000)); // Simula éxito
    } else {
      return throwError(() => new Error('Pago rechazado')).pipe(delay(2000));
    }
  }
}
