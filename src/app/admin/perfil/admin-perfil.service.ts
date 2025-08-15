import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AdminPerfil } from './admin-perfil.model';
import { Notificacion } from  './../notificaciones/notificacion.model';
import { Log } from './../logs/log.model';
import { Session } from './../logs/sesion.model';


@Injectable({ providedIn: 'root' })
export class AdminPerfilService {
  private apiUrl = 'https://api.amigovet.com/admin/perfil';

  constructor(private http: HttpClient) {}

  getPerfil(): Observable<AdminPerfil> {
    return this.http.get<AdminPerfil>(`${this.apiUrl}`);
  }

  cambiarContraseña(data: { actual: string; nueva: string }): Observable<{ mensaje: string }> {
    return this.http.post<{ mensaje: string }>(`${this.apiUrl}/cambiar-contraseña`, data);
  }

  asignarRol(email: string, nuevoRol: 'admin' | 'usuario'): Observable<{ mensaje: string }> {
    return this.http.put<{ mensaje: string }>(`${this.apiUrl}/asignar-rol`, { email, nuevoRol });
  }
}

