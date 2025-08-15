// 📁 shared/log.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LogService {
  private apiUrl = `${environment.apiUrl}/logs`;

  constructor(private http: HttpClient) {}

  registrar(log: {
    accion: string;
    contexto: string;
    usuario?: string;
    rolDetectado?: string;
    rolEsperado?: string;
    exito?: boolean;
    motivo?: string;
    fecha?: Date;
  }) {
    const payload = {
      ...log,
      fecha: log.fecha || new Date(),
      rolDetectado: log.rolDetectado ?? undefined,
      rolEsperado: log.rolEsperado ?? undefined
    };

    this.http.post(this.apiUrl, payload).subscribe({
      next: () => {
        console.log(`[LOG] ${payload.accion} | ${payload.usuario ?? 'Desconocido'} | ${payload.exito ? '✅' : '❌'} | ${payload.motivo ?? 'Sin motivo'} | ${payload.fecha.toLocaleString('es-PE', { timeZone: 'America/Lima' })}`);
      },
      error: (err) => {
        console.error(`[LOG ERROR] No se pudo registrar la acción "${payload.accion}": ${err.message}`);
      }
    });
  }
}

