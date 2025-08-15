export interface Mascota {
  id: number;               
  nombre: string;
  especie: string;
  foto: string;
  historial: {
    vacunas: string[];
    tratamientos: string[];
    cirugias: string[];
  };
}

