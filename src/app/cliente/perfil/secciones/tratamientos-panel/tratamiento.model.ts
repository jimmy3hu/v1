export interface Tratamiento {
  id: string;
  mascotaId: string;
  nombre: string;
  descripcion?: string;
  fechaInicio: Date;
  fechaFin?: Date;
  veterinario?: string;
  observaciones?: string;
}
