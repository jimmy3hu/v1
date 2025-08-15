export interface Vacuna {
  nombre: string;
  fecha: Date;
  aplicada: boolean;
  origen: 'manual' | 'sistema';
  observaciones?: string;
}
