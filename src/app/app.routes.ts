import { Routes } from '@angular/router';

// 🧑‍⚕️ Cliente público
import { HomeComponent } from './cliente/home/home.component';
import { NosotrosComponent } from './cliente/nosotros/nosotros.component';
import { ProductosClienteComponent } from './cliente/productos/productoscliente.component';
import { ServiciosClienteComponent } from './cliente/servicios/serviciosclientecomponent';
import { EmergenciaComponent } from './cliente/emergencia/emergencia.component';
import { ContactoComponent } from './cliente/contacto/contacto.component';
import { NutricionComponent } from './cliente/nutricion/nutricion.component';
import { VacunasComponent } from './cliente/vacunas/vacunas.component';
import { BienestarComponent } from './cliente/bienestar/bienestar.component';
import { VerServicioComponent } from './cliente/detalleservicio/verdetalleservicio.component';
import { RegistrarCitaComponent } from './cliente/registrar-cita/registrar-cita.component';
import { PerfilPageComponent } from './cliente/perfil/perfil-page.component';
import { PasarelaPagoComponent } from './cliente/pasarela-pago/pasarela-pago.component'; 

// 🛡️ Admin
import { AdminDashboardPageComponent } from './admin/dashboard/admin-dashboard-page.component';
import { AdminPerfilPageComponent } from './admin/perfil/admin-perfil-page.component';
import { AdminLogsPageComponent } from './admin/logs/admin-logs-page.component';
import { NotificacionesAdminComponent } from './admin/notificaciones/notificaciones-admin.component';
import { AdminUsuariosPageComponent } from './admin/gestion-usuarios/admin-usuarios-page.component';
import { AdminAuditoriaPageComponent } from './admin/auditoria/admin-auditoria-page.component';
import { ProductosAdminComponent } from './admin/admin-productos/admin-productos-page.component';

// 🔐 Auth
import { LoginComponent } from './auth/login/login.component';
import { RegistroComponent } from './auth/registro/registro.component';
import { CambiarContraseñaComponent } from './auth/contraseña/cambiar-contraseña.component';
import { RecuperarContrasenaComponent } from './auth/recuperar-contrasena/recuperar-contrasena.component';

// 🧯 Fallback
import { NotFoundComponent } from './pages/not-found/not-found.component';

// 🛡️ Guards
import { RolGuard } from './core/guards/rol.guard';

// 🧩 Layouts
import { LayoutClienteComponent } from './cliente/layout-cliente/layout-cliente.component';
import { LayoutAdminComponent } from './admin/layout-admin/layout-admin.component';

export const routes: Routes = [
  // 🏁 Redirección raíz
  { path: '', redirectTo: 'cliente/home', pathMatch: 'full' },

  // 🔐 Rutas públicas de autenticación
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'recuperar-contraseña', component: RecuperarContrasenaComponent },
  { path: 'cambiar-contraseña', component: CambiarContraseñaComponent },

  // 🌐 Cliente público y privado
  {
    path: 'cliente',
    component: LayoutClienteComponent,
    children: [
      // 🧑‍⚕️ Público
      { path: 'home', component: HomeComponent },
      { path: 'nosotros', component: NosotrosComponent },
      { path: 'productos', component: ProductosClienteComponent },
      { path: 'servicios', component: ServiciosClienteComponent },
      { path: 'contacto', component: ContactoComponent },
      { path: 'nutricion', component: NutricionComponent },
      { path: 'vacunas', component: VacunasComponent },
      { path: 'bienestar', component: BienestarComponent },
      { path: 'servicio/:id', component: VerServicioComponent },
      { path: 'emergencia', component: EmergenciaComponent },
      { path: 'registrar-cita/:id', component: RegistrarCitaComponent },
      { path: 'pasarela-pagos', component: PasarelaPagoComponent },

      // 🔒 Privado
      {
        path: 'perfil',
        component: PerfilPageComponent,
        canActivate: [RolGuard],
        data: { rol: 'usuario' }
      }
    ]
  },

  // 🛡️ Admin privado
  {
    path: 'admin',
    component: LayoutAdminComponent,
    canActivateChild: [RolGuard],
    data: { rol: 'admin' },
    children: [
      { path: 'dashboard', component: AdminDashboardPageComponent },
      { path: 'perfil', component: AdminPerfilPageComponent },
      { path: 'logs', component: AdminLogsPageComponent },
      { path: 'notificaciones', component: NotificacionesAdminComponent },
      { path: 'usuarios', component: AdminUsuariosPageComponent },
      { path: 'auditoria', component: AdminAuditoriaPageComponent },
      { path: 'productos', component: ProductosAdminComponent }
    ]
  },

  // 🧯 Fallback emocional
  { path: '**', component: NotFoundComponent }
];






