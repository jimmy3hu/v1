import { Log } from '../logs/log.model';
import { Session } from '../logs/sesion.model';
import { Notificacion } from '../notificaciones/notificacion.model';

export interface AdminPerfil {
  id: number;
  nombre: string;
  email: string;
  rol: 'admin';
  fecha_creacion: string;
  estado: 'activo' | 'suspendido';
  ultimoAcceso: Date;
  fotoPerfilUrl?: string;
  logs: Log[];
  notificaciones: Notificacion[];
  sesiones: Session[];
}

