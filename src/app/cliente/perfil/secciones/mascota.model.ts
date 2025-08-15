import { Vacuna } from '../secciones/vacunas-panel/vacunas.model';
import { Tratamiento } from '../secciones/tratamientos-panel/tratamiento.model';


export interface Mascota {
  id: string;
  nombre: string;
  especie: string;
  raza?: string;
  sexo: 'Macho' | 'Hembra' | 'Otro';
  edad?: number;
  peso?: number;
  fotoUrl?: string;
  observaciones?: string;

  vacunas?: Vacuna[];
  tratamientos?: Tratamiento[];
  examenes?: Examen[];
  cirugias?: Cirugia[];
}

export interface Examen {
  tipo: string;
  resultado?: string;
  fecha: Date;
  observaciones?: string;
}

export interface Cirugia {
  nombre: string;
  fecha: Date;
  descripcion?: string;
  veterinario?: string;
}
