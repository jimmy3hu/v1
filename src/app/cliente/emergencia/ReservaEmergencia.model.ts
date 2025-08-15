export interface ReservaEmergencia {
  usuario_id: number;
  mascota_id: number;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  pet?: string;
  motivo: string;
  fecha: string;
}
