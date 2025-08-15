import { Component, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { Producto } from '../../cliente/productos/productscliente.model'; 

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  terminoBusqueda: string = '';

  @ViewChild('productosSection') productosSection!: ElementRef;

  productos: Producto[] = [
    {
            id: 1,
            title: 'Shampoo para perro',
            description: 'Shampoo especial para perros con fórmula suave para piel sensible. Ideal para mantener el pelaje limpio, brillante y libre de olores.',
            category: 'higiene-canina',
            price: 12.99,
            discountPercentage: 5,
            rating: 4.7,
            stock: 45,
            tags: ['perros', 'shampoo', 'higiene'],
            brand: 'AmigoVet',
            sku: 'PET-AMGV-SHAM-001',
            weight: 250,
            dimensions: { width: 8, height: 18, depth: 6 },
            warrantyInformation: 'Garantía de satisfacción 7 días',
            shippingInformation: 'Envío entre 2 y 4 días hábiles',
            availabilityStatus: 'Disponible',
            reviews: [],
            returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
            minimumOrderQuantity: 1,
            meta: {
              createdAt: '2025-06-27T12:00:00.000Z',
              updatedAt: '2025-06-27T12:00:00.000Z',
              barcode: '1234567890123',
              qrCode: 'assets/images/1.png'
            },
            images: [
              'assets/images/1.png',
              'assets/images/1.png'
            ],
            thumbnail: 'assets/images/1.png'
          },
          {
      id: 2,
      title: 'Shampoo para gato',
      description: 'Shampoo especial para gatos con fórmula suave para piel sensible. Ideal para mantener el pelaje limpio, brillante y libre de olores.',
      category: 'higiene-felina',
      price: 12.99,
      discountPercentage: 5,
      rating: 4.7,
      stock: 45,
      tags: ['gatos', 'shampoo', 'higiene'],
      brand: 'AmigoVet',
      sku: 'PET-AMGV-SHAM-002',
    weight: 250,
    dimensions: { width: 7.5, height: 17.5, depth: 5.5 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 3 días hábiles', 
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
      meta: {
        createdAt: '2025-06-27T12:00:00.000Z',
        updatedAt: '2025-06-27T12:00:00.000Z',
        barcode: '1234567890123',
        qrCode: 'assets/images/2.png'
      },
      images: [
        'assets/images/2.png',
        'assets/images/2.png'
      ],
      thumbnail: 'assets/images/2.png'
    },
  ];

  constructor(private router: Router) {}

  onBuscar(termino: string): void {
    const terminoNormalizado = termino.trim().toLowerCase();
    this.terminoBusqueda = terminoNormalizado;

    const coincidencias = this.productos.some(p =>
      p.title.toLowerCase().includes(terminoNormalizado) ||
      p.description.toLowerCase().includes(terminoNormalizado) ||
      p.category.toLowerCase().includes(terminoNormalizado) ||
      p.tags?.some((tag: string) => tag.toLowerCase().includes(terminoNormalizado))
    );

    if (coincidencias) {
      setTimeout(() => {
        this.productosSection?.nativeElement.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      this.router.navigate(['/not-found']);
    }
  }
}

