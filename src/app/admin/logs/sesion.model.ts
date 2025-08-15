export interface Session {
  id: number;
  token: string;
  usuarioId: number;
  fechaInicio: Date;
  fechaExpiracion: Date;
  activo: boolean;
}
