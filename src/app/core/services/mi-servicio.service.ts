import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MiServicio {

  private apiUrl = 'https://api.amigovet.com/servicios'; 
  
  constructor(private http: HttpClient) {}

  // 🩺 Crear nuevo servicio
  crearServicio(servicio: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, servicio);
  }

  // 🛠️ Actualizar servicio existente
  actualizarServicio(servicio: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${servicio.id}`, servicio);
  }

  // 🧹 Eliminar servicio
  eliminarServicio(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // 🔍 Obtener servicio por ID
  getServicioPorId(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // 📋 Listar todos los servicios
  getServicios(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
