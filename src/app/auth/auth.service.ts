import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface UsuarioSession {
  nombre_completo: string;
  rol_id: number;
  requiereCambio: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usuarioSubject = new BehaviorSubject<UsuarioSession | null>(null);
  usuario$ = this.usuarioSubject.asObservable();

  get usuarioActual$(): Observable<UsuarioSession | null> {
    return this.usuario$;
  }

  getUsuario(): UsuarioSession | null {
    return this.usuarioSubject.getValue();
  }

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {
    this.restaurarSesion();
  }

  private restaurarSesion(): void {
    if (typeof window === 'undefined') return;

    const data = localStorage.getItem('usuarioSession');
    if (!data) return;

    try {
      const parsed: UsuarioSession = JSON.parse(data);
      this.usuarioSubject.next(parsed);
      console.log(`🧠 Sesión restaurada: ${parsed.nombre_completo} [rol ${parsed.rol_id}]`);
    } catch (e) {
      console.error('❌ Error al parsear usuarioSession:', e);
      localStorage.removeItem('usuarioSession');
    }
  }

  setUsuario(nombre_completo: string, rol_id: number, requiereCambio: boolean = false): void {
    const session: UsuarioSession = { nombre_completo, rol_id, requiereCambio };
    if (typeof window !== 'undefined') {
      localStorage.setItem('usuarioSession', JSON.stringify(session));
    }
    this.usuarioSubject.next(session);
    console.log(`🧠 Sesión iniciada: ${nombre_completo} [rol ${rol_id}]`);
  }

  setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  cerrarSesion(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('usuarioSession');
      localStorage.removeItem('token');
    }
    this.usuarioSubject.next(null);
    console.log('🧼 Sesión cerrada');
  }

  esAdmin(): boolean {
    return this.usuarioSubject.getValue()?.rol_id === 1;
  }

  esUsuario(): boolean {
    return this.usuarioSubject.getValue()?.rol_id === 2;
  }

  requiereCambio(): boolean {
    return this.usuarioSubject.getValue()?.requiereCambio === true;
  }

  getToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  }

  isTokenExpirado(): boolean {
    const token = this.getToken();
    if (!token) return true;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiracion = payload.exp * 1000;
      return Date.now() > expiracion;
    } catch (e) {
      console.error('❌ Token inválido:', e);
      return true;
    }
  }

  getRol(): 'admin' | 'usuario' | undefined {
    const rolId = this.usuarioSubject.getValue()?.rol_id;
    return rolId === 1 ? 'admin' : rolId === 2 ? 'usuario' : undefined;
  }

  recuperarPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/recuperar-password`, { email });
  }

  login(payload: { correo: string; contrasena: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, payload);
  }
}


