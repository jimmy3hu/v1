export interface Log {
  id: number;
  tipo: 'LOGIN' | 'LOGOUT' | 'ERROR' | 'AUDITORIA';
  mensaje: string;
  fecha: Date;
  usuarioId: number;
  accion: string;
  vista: string;
}

