import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Notificacion } from './notificacion.model';

@Injectable({
  providedIn: 'root'
})
export class NotificacionesAdminService {
  private apiUrl = 'https://api.amigovet.com/admin/notificaciones';

  constructor(private http: HttpClient) {}

  getTodas(): Observable<Notificacion[]> {
    return this.http.get<Notificacion[]>(`${this.apiUrl}`);
  }

  marcarComoLeido(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/leido`, {});
  }

  enviar(notif: Partial<Notificacion>): Observable<Notificacion> {
    return this.http.post<Notificacion>(`${this.apiUrl}/enviar`, notif);
  }
}
