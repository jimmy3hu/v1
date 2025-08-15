export interface carrito {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
  imagen?: string;
  categoria?: 'Comida' | 'Premios' | 'Farmacia' | 'Accesorios';
  descripcionCorta?: string;
  origen?: 'Tienda' | 'Consulta' | 'Farmacia';
}





