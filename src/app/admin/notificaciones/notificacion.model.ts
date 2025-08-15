export interface Notificacion {
  id: number;
  usuario_id: number;
  tipo: 'email' | 'push' | 'whatsapp';
  mensaje: string;
  leido: boolean;
  fecha: string;
}
