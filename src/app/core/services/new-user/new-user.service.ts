import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, catchError, Observable, throwError } from 'rxjs';
import { Customer } from '../../models/customer/customer.model';
import { environment } from '../../../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class NewUserService {
  private readonly apiUrl = environment.apiUrl + '/usuarios';
  private readonly emergenciaUrl = environment.apiUrl + '/emergencias';
  private clienteActual = new BehaviorSubject<Customer | null>(null);

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    const cliente = this.cargarClienteLocal();
    if (cliente) {
      this.clienteActual.next(cliente);
    }
  }

  // ✅ Método para registrar emergencia
  registrarEmergencia(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post<any>(this.emergenciaUrl, data, { headers }).pipe(
      catchError(error => {
        console.error('🚨 Error al registrar emergencia:', error);
        return throwError(() => new Error(
          error?.error?.message || 'No se pudo registrar la emergencia. Intenta nuevamente más tarde.'
        ));
      })
    );
  }

  // ✅ Método para crear cliente
  createCustomer(customer: Customer): Observable<Customer> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post<Customer>(this.apiUrl, customer, { headers }).pipe(
      catchError(error => {
        console.error('🚨 Error al crear cliente:', error);
        return throwError(() => new Error(
          error?.error?.message || 'No pudimos registrar al cliente. Intenta nuevamente más tarde.'
        ));
      })
    );
  }

  // ✅ Método para obtener clientes
  getUsers(): Observable<{ customers: Customer[] }> {
    return this.http.get<{ customers: Customer[] }>(this.apiUrl).pipe(
      catchError(error => {
        console.error('🚨 Error al obtener clientes:', error);
        return throwError(() => new Error(
          error?.error?.message || 'No pudimos cargar los clientes. Por favor, intenta más tarde.'
        ));
      })
    );
  }

  // ✅ Persistencia del cliente actual
  setClienteActual(cliente: Customer): void {
    this.clienteActual.next(cliente);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('clienteActual', JSON.stringify(cliente));
    }
  }

  getClienteActual$(): Observable<Customer | null> {
    return this.clienteActual.asObservable();
  }

  getClienteActual(): Customer | null {
    return this.clienteActual.value;
  }

  limpiarCliente(): void {
    this.clienteActual.next(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('clienteActual');
    }
  }

  private cargarClienteLocal(): Customer | null {
    if (isPlatformBrowser(this.platformId)) {
      const guardado = localStorage.getItem('clienteActual');
      return guardado ? JSON.parse(guardado) : null;
    }
    return null;
  }
}







