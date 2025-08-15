import { Injectable } from '@angular/core';
import { Producto } from './productscliente.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productos: Producto[] = [
    {
      id: 1,
      title: 'Collar para perro',
      description: 'Resistente y cómodo, ideal para paseos seguros.',
      category: 'accesorios-caninos',
      price: 25,
      discountPercentage: 0,
      rating: 4.5,
      stock: 20,
      tags: ['collar', 'perro', 'accesorio'],
      brand: 'AmigoVet',
      sku: 'COLL-AMGV-001',
      weight: 150,
      dimensions: { width: 10, height: 3, depth: 2 },
      warrantyInformation: 'Garantía de 30 días por defectos de fábrica',
      shippingInformation: 'Envío entre 2 y 4 días hábiles',
      availabilityStatus: 'Disponible',
      reviews: [],
      returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
      minimumOrderQuantity: 1,
      meta: {
        createdAt: '2025-06-27T12:00:00.000Z',
        updatedAt: '2025-06-27T12:00:00.000Z',
        barcode: '1234567890123',
        qrCode: 'assets/images/collar.png'
      },
      images: ['assets/images/collar.png'],
      thumbnail: 'assets/images/collar.png'
    },
    {
      id: 2,
      title: 'Juguete interactivo para gato',
      description: 'Estimula la curiosidad y el juego activo.',
      category: 'juguetes-felinos',
      price: 40,
      discountPercentage: 10,
      rating: 4.8,
      stock: 35,
      tags: ['juguete', 'gato', 'interactivo'],
      brand: 'AmigoVet',
      sku: 'JUG-AMGV-GAT-002',
      weight: 200,
      dimensions: { width: 12, height: 6, depth: 6 },
      warrantyInformation: 'Garantía de satisfacción 7 días',
      shippingInformation: 'Envío entre 2 y 4 días hábiles',
      availabilityStatus: 'Disponible',
      reviews: [],
      returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
      minimumOrderQuantity: 1,
      meta: {
        createdAt: '2025-06-27T12:00:00.000Z',
        updatedAt: '2025-06-27T12:00:00.000Z',
        barcode: '9876543210987',
        qrCode: 'assets/images/juguete.png'
      },
      images: ['assets/images/juguete.png'],
      thumbnail: 'assets/images/juguete.png'
    }

  ];

  getCatalogo(): Producto[] {
    return this.productos;
  }
}
