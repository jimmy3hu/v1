// 📁 core/guards/rol.guard.ts
import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanActivateChild,
  ActivatedRouteSnapshot,
  Router
} from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { ToastService } from '../../shared/toast-service';
import { LogService } from '../../shared/log.service'; // Asegúrate que esté decorado con @Injectable

@Injectable({ providedIn: 'root' })
export class RolGuard implements CanActivate, CanActivateChild {
  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastService,
    private logService: LogService
  ) {}

  private validarAcceso(expectedRol: string | undefined, contexto: string): boolean {
    const userRol = this.auth.getRol(); // 'admin', 'usuario' o null

    if (userRol === expectedRol) {
      return true;
    }

    const mensajes: Record<string, string> = {
      admin: 'Acceso denegado. Esta sección es solo para usuarios.',
      usuario: 'Acceso denegado. Esta sección es solo para administradores.',
      default: 'Acceso denegado. No se detectó un rol válido.'
    };

    const rutas: Record<string, string> = {
      admin: '/admin/dashboard',
      usuario: '/cliente/servicios',
      default: '/login'
    };

    const mensaje = mensajes[userRol ?? 'default'];
    const ruta = rutas[userRol ?? 'default'];

    this.toast.error(mensaje);

    this.logService.registrar({
      accion: 'Intento de acceso no autorizado',
      contexto,
      usuario: this.auth.getUsuario()?.nombre_completo || 'Desconocido',
      rolDetectado: userRol,
      rolEsperado: expectedRol,
      exito: false,
      motivo: mensaje
    });

    this.router.navigate([ruta], userRol ? {} : {
      queryParams: { error: 'Acceso denegado por rol' }
    });

    return false;
  }

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRol = route.data['rol'];
    return this.validarAcceso(expectedRol, 'canActivate');
  }

  canActivateChild(childRoute: ActivatedRouteSnapshot): boolean {
    const expectedRol = childRoute.parent?.data['rol'];
    return this.validarAcceso(expectedRol, 'canActivateChild');
  }
}
