import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { CarritoService } from '../../cliente/carrito/carritoservice';
import { carrito } from '../../cliente/carrito/carrito.model';
import { Producto } from './productscliente.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './productoscliente.component.html',
  styleUrls: ['./productoscliente.component.css']
})
export class ProductosClienteComponent implements OnInit {
  carrito: carrito[] = [];
  productoAgregadoId: number | null = null;
  expandedProductId: number | null = null;
  visibleSeccion: string | null = null;

  products: Producto[] = [];
  productosVisibles: Producto[] = [];
  terminoBusqueda: string = '';

  constructor(
    private http: HttpClient,
    private carritoService: CarritoService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.http.get<{ products: Producto[] }>('https://dummyjson.com/products?limit=10')
      .subscribe(data => {
        this.products = [
          ...data.products,
          {
            id: 1,
            title: 'Shampoo para perro',
            description: 'Shampoo especial para perros con fórmula suave.',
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
            warrantyInformation: 'Garantía 7 días',
            shippingInformation: 'Envío 2-4 días hábiles',
            availabilityStatus: 'Disponible',
            reviews: [],
            returnPolicy: 'Cambios con boleta en 7 días',
            minimumOrderQuantity: 1,
            meta: {
              createdAt: '2025-06-27T12:00:00.000Z',
              updatedAt: '2025-06-27T12:00:00.000Z',
              barcode: '1234567890123',
              qrCode: 'assets/images/1.png'
            },
            images: ['assets/images/1.png'],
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
    {
  id: 3,
  title: "Collar para perro",
  description: "Collar ajustable y cómodo para perros, hecho de materiales duraderos y suaves. Ideal para paseos diarios y entrenamientos.",
  category: "accesorios-caninos",
  price: 18.50,
  discountPercentage: 7,
  rating: 4.9,
  stock: 35,
  tags: ["perros", "collar", "accesorios"],
  brand: "AmigoVet",
  sku: 'PET-AMGV-COLL-001',
    weight: 150,
    dimensions: { width: 4, height: 14, depth: 4 },
    warrantyInformation: 'Garantía de satisfacción 10 días',
    shippingInformation: 'Envío entre 3 y 5 días hábiles', 
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 10 días con boleta', 
    minimumOrderQuantity: 1,
  meta: {
    createdAt: "2025-06-27T12:00:00.000Z",
    updatedAt: "2025-06-27T12:00:00.000Z",
    barcode: "1234567890456",
    qrCode: "assets/images/4.png"
  },
  images: [
    "assets/images/4.png",
    "assets/images/4.png"
  ],
  thumbnail: "assets/images/4.png"
  },
  {
    id: 4,
    title: 'Collar para gato',
    description: 'Collar ajustable y cómodo para gatos, hecho de materiales duraderos y suaves. Ideal para los engreídos de casa.',
    category: 'accesorios-felinos',
    price: 18.50,
    discountPercentage: 7,
    rating: 4.9,
    stock: 35,
    tags: ['gatos', 'collar', 'accesorios'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-COLL-002',
    weight: 120, 
    dimensions: { width: 3.5, height: 12, depth: 3.5 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890457',
      qrCode: 'assets/images/3.png'
    },
    images: [
      'assets/images/3.png',
      'assets/images/3.png'
    ],
    thumbnail: 'assets/images/3.png'
  },
  {
    id: 6,
    title: 'Perfume para perro',
    description: 'Fragancia suave especialmente diseñada para perros. Deja el pelaje con un aroma fresco sin causar irritaciones, ideal para usar después del baño o entre salidas.',
    category: 'fragancias',
    price: 18.50,
    discountPercentage: 7,
    rating: 4.9,
    stock: 35,
    tags: ['perros', 'perfume', 'fragancia', 'higiene'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-PERF-001',
    weight: 100, 
    dimensions: { width: 5, height: 10, depth: 5 },
    warrantyInformation: 'Garantía de satisfacción 5 días', 
    shippingInformation: 'Envío entre 1 y 3 días hábiles', 
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 5 días con boleta', 
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890458',
      qrCode: 'assets/images/5.png'
    },
    images: [
      'assets/images/5.png',
      'assets/images/5.png'
    ],
    thumbnail: 'assets/images/5.png'
  },
  {
    id: 7,
    title: 'Perfume para gato',
    description: 'Fragancia suave especialmente diseñada para gatos. Deja el pelaje con un aroma fresco sin causar irritaciones, ideal para usar después del baño o entre salidas.',
    category: 'fragancias',
    price: 18.50,
    discountPercentage: 7,
    rating: 4.9,
    stock: 35,
    tags: ['gatos', 'perfume', 'fragancia', 'higiene'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-PERF-002',
    weight: 120,
    dimensions: { width: 3.5, height: 12, depth: 3.5 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890791',
      qrCode: 'assets/images/6.png'
    },
    images: [
      'assets/images/6.png',
      'assets/images/6.png'
    ],
    thumbnail: 'assets/images/6.png'
  },
  {
    id: 8,
    title: 'Antipulgas para perro',
    description: 'Solución antipulgas en spray con fórmula veterinaria, diseñada para eliminar pulgas y garrapatas sin irritar la piel del perro. Deja un aroma fresco y sensación de limpieza duradera.',
    category: 'antipulgas',
    price: 18.50,
    discountPercentage: 7,
    rating: 4.9,
    stock: 35,
    tags: ['perros', 'antipulgas', 'spray', 'higiene'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-ANTI-001',
    weight: 150,
    dimensions: { width: 4, height: 14, depth: 4 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890789',
      qrCode: 'assets/images/8.png'
    },
    images: [
      'assets/images//8.png',
      'assets/images/8.png'
    ],
    thumbnail: 'assets/images/8.png'
  },
  {
    id: 9,
    title: 'Antipulgas para gato',
    description: 'Spray antipulgas formulado especialmente para gatos. Elimina pulgas y garrapatas sin irritar su piel sensible. Ideal para aplicar después del baño o como tratamiento preventivo. Aroma fresco y suave.',
    category: 'antipulgas',
    price: 18.50,
    discountPercentage: 7,
    rating: 4.9,
    stock: 35,
    tags: ['gatos', 'antipulgas', 'spray', 'higiene'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-ANTI-002',
    weight: 130,
    dimensions: { width: 3.8, height: 13.5, depth: 3.8 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890790',
      qrCode: 'assets/images/9.png'
    },
    images: [
      'assets/images/9.png',
      'assets/images/9.png'
    ],
    thumbnail: 'assets/images/9.png'
  },
  {
    id: 10,
    title: 'Galletas premio para perro',
    description: 'Deliciosas galletas nutritivas elaboradas con ingredientes naturales. Ideales como premio para reforzar el buen comportamiento o simplemente consentir a tu perro.',
    category: 'snacks-caninos',
    price: 12.90,
    discountPercentage: 5,
    rating: 4.8,
    stock: 60,
    tags: ['perros', 'premios', 'galletas', 'snacks'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-SNCK-001',
    weight: 300,
    dimensions: { width: 10, height: 15, depth: 5 },
    warrantyInformation: 'Producto no perecedero, consumir antes de la fecha de vencimiento',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta y empaque cerrado',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890812',
      qrCode: 'assets/images/10.png'
    },
    images: [
      'assets/images//10.png',
      'assets/images//10.png'
    ],
    thumbnail: 'assets/images/10.png'
  },
  {
    id: 11,
    title: 'Galletas premio para gato',
    description: 'Deliciosas galletas crujientes hechas con ingredientes naturales, pensadas para el paladar felino. Perfectas como recompensa o snack saludable entre comidas.',
    category: 'premios-felinos',
    price: 10.90,
    discountPercentage: 5,
    rating: 4.8,
    stock: 50,
    tags: ['gatos', 'premios', 'snack', 'alimentación'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-TREAT-002',
    weight: 100,
    dimensions: { width: 10, height: 15, depth: 4 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890813',
      qrCode: 'assets/images/11.png'
    },
    images: [
      'assets/images/11.png',
      'assets/images/11.png'
    ],
    thumbnail: 'assets/images/11.png'
  },
  {
    id: 12,
    title: 'Ropita para perro',
    description: 'Cómoda y estilizada prenda para perro, hecha con telas suaves y resistentes. Ideal para brindar protección en climas frescos y darle un toque de estilo único a tu mascota.',
    category: 'moda-canina',
    price: 24.90,
    discountPercentage: 10,
    rating: 4.7,
    stock: 40,
    tags: ['perros', 'ropa', 'moda', 'accesorios'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-WEAR-001',
    weight: 200,
    dimensions: { width: 20, height: 25, depth: 5 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890814',
      qrCode: 'assets/image/12.png'
    },
    images: [
      'assets/images/12.png',
      'assets/images/12.png'
    ],
    thumbnail: 'assets/images/12.png'
  },
  {
    id: 13,
    title: 'Ropita para gato',
    description: 'Prenda suave y cómoda especialmente diseñada para gatos. Ofrece abrigo sin incomodar sus movimientos, ideal para climas frescos o simplemente para lucir con estilo.',
    category: 'moda-felina',
    price: 24.90,
    discountPercentage: 5,
    rating: 4.8,
    stock: 50,
    tags: ['gatos', 'ropa', 'moda', 'confort'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-APP-001',
    weight: 120,
    dimensions: { width: 18, height: 22, depth: 2 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890815',
      qrCode: 'assets/images/13.png'
    },
    images: [
      'assets/images/13.png',
      'assets/images/13.png'
    ],
    thumbnail: 'assets/images/13.png'
  },
  {
    id: 14,
    title: 'Juguete para perro',
    description: 'Juguete interactivo y resistente, diseñado especialmente para perros de todas las edades. Estimula la actividad física y mental, y es ideal para juegos de lanzar y morder.',
    category: 'juguetes-caninos',
    price: 19.90,
    discountPercentage: 5,
    rating: 4.8,
    stock: 60,
    tags: ['perros', 'juguetes', 'diversión', 'entrenamiento'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-TOY-001',
    weight: 200,
    dimensions: { width: 10, height: 10, depth: 10 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890816',
      qrCode: 'assets/images/14.png'
    },
    images: [
      'assets/images/14.png',
      'assets/images/14.png'
    ],
    thumbnail: 'assets/images/14.png'
  },
  {
    id: 15,
    title: 'Juguete para gato',
    description: 'Divertido juguete interactivo diseñado para estimular la curiosidad y el instinto cazador de los gatos. Fabricado con materiales seguros y resistentes, ideal para juego diario y enriquecimiento ambiental.',
    category: 'juguetes-felinos',
    price: 16.90,
    discountPercentage: 5,
    rating: 4.8,
    stock: 50,
    tags: ['gatos', 'juguetes', 'diversión', 'entretenimiento'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-TOY-002',
    weight: 80,
    dimensions: { width: 10, height: 10, depth: 5 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890817',
      qrCode: 'assets/images/15.png'
    },
    images: [
      'assets/images/15.png',
      'assets/images/15.png'
    ],
    thumbnail: 'assets/images/15.png'
  },
  {
    id: 16,
    title: 'Cama suave para mascota',
    description: 'Cama acolchada y cómoda para perros o gatos. Brinda abrigo y confort, ideal para climas frescos o para crear un rincón de descanso seguro y estilizado.',
    category: 'descanso-mascotas',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'cama', 'descanso', 'confort'],
    brand: 'AmigoVet',
    sku: 'PET-AMGV-BED-001',
    weight: 500,
    dimensions: { width: 40, height: 10, depth: 30 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-06-27T12:00:00.000Z',
      barcode: '1234567890818',
      qrCode: 'assets/images/16.png'
    },
    images: [
      'assets/images/16.png',
      'assets/images/16.png'
    ],
    thumbnail: 'assets/images/16.png'
  },
    {
    id: 17,
    title: 'Cama suave para gatos',
    description: 'Cama acolchada y cómoda para gatos. Brinda abrigo y confort, ideal para climas frescos o para crear un rincón de descanso seguro y estilizado.',
    category: 'descanso-mascotas',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'cama', 'descanso', 'confort'],
    brand: 'AmigoVet',
    sku: 'AMGV-CATBED-FLP-2025',
    weight: 480,
    dimensions: { width: 42, height: 12, depth: 32 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/17.png'
    },
    images: [
      'assets/images/17.png',
      'assets/images/17.png'
    ],
    thumbnail: 'assets/images/17.png'
  },
      {
    id: 18,
    title: 'Refugio rústico para mascotas medianas',
    description: 'Casita de madera tratada con interior térmico. Ideal para perros medianos que buscan un rincón cálido, seguro y visualmente armonioso en exteriores o balcones.',
    category: 'descanso-mascotas',
    price: 34.50,
    discountPercentage: 12,
    rating: 4.7,
    stock: 38,
    tags: ['refugio', 'madera', 'perros', 'exterior', 'calidez'],
    brand: 'AmigoVet',
    sku: 'PTND-DOGHUT-WD-2025',
    weight: 480,
    dimensions: { width: 58, height: 45, depth: 40 },
    warrantyInformation: 'Garantía estructural de 15 días',
    shippingInformation: 'Entrega entre 3 y 5 días hábiles con embalaje reforzado',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Devolución o cambio dentro de los primeros 10 días con comprobante',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-07-01T10:30:00.000Z',
    updatedAt: '2025-07-28T18:00:00.000Z',
    barcode: '9988776655443',
      qrCode: 'assets/images/18.png'
    },
    images: [
      'assets/images/18.png',
      'assets/images/18.png'
    ],
    thumbnail: 'assets/images/18.png'
  },
      {
    id: 19,
    title: 'Nido de mimbre con interior cálido para felinos',
    description: 'Refugio artesanal en mimbre natural con base acolchada. Diseñado para gatos que buscan privacidad, abrigo y un rincón visualmente armonioso dentro del hogar.',
    category: 'descanso-mascotas',
    price: 33.80,
    discountPercentage: 10,
    rating: 4.8,
    stock: 39,
    tags: ['gatos', 'refugio', 'mimbre', 'calidez', 'artesanal'],
    brand: 'AmigoVet',
    sku: 'AMGV-GATONIDO-FLP-2025',
    weight: 520,
    dimensions: { width: 45, height: 38, depth: 35 },
    warrantyInformation: 'Garantía de fabricación 10 días',
    shippingInformation: 'Despacho entre 3 y 6 días hábiles con protección anti-humedad',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios o devoluciones dentro de los primeros 10 días con comprobante',
    minimumOrderQuantity: 1,
    meta: {
    createdAt: '2025-07-02T11:15:00.000Z',
    updatedAt: '2025-07-28T18:30:00.000Z',
    barcode: '9988776655444',
      qrCode: 'assets/images/19.png'
    },
    images: [
      'assets/images/19.png',
      'assets/images/19.png'
    ],
    thumbnail: 'assets/images/19.png'
  },
      {
    id: 20,
    title: 'Kennel portátil con ventilación para perros grandes',
    description: 'Espacio seguro y ventilado para perros grandes. Fabricado en polímero resistente con puertas metálicas y base acolchada. Ideal para viajes, clínicas o rincones tranquilos del hogar.',
    category: 'descanso-mascotas',
    price: 48.90,
    discountPercentage: 15,
    rating: 4.6,
    stock: 27,
    tags: ['perros', 'kennel', 'viaje', 'seguridad', 'ventilación'],
    brand: 'AmigoVet',
    sku: 'CNPL-KNL-LGTR-2025',
    weight: 980,
    dimensions: { width: 72, height: 58, depth: 50 },
    warrantyInformation: 'Garantía de estructura 20 días',
    shippingInformation: 'Entrega entre 4 y 7 días hábiles con protección reforzada',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 10 días con comprobante de compra',
    minimumOrderQuantity: 1,
    meta: {
    createdAt: '2025-07-03T09:45:00.000Z',
    updatedAt: '2025-07-28T18:45:00.000Z',
    barcode: '9988776655445',
      qrCode: 'assets/images/20.png'
    },
    images: [
      'assets/images/20.png',
      'assets/images/20.png'
    ],
    thumbnail: 'assets/images/20.png'
  },
      {
    id: 21,
    title: 'Transportín cerrado con base térmica para gatos',
    description: 'Kennel compacto y seguro para gatos, con ventilación lateral y base acolchada térmica. Ideal para traslados cortos, visitas al veterinario o como refugio temporal en casa.',
    category: 'descanso-mascotas',
    price: 36.40,
    discountPercentage: 11,
    rating: 4.7,
    stock: 33,
    tags: ['gatos', 'kennel', 'transportín', 'seguridad', 'térmico'],
    brand: 'FelinoCare',
    sku: 'FLCAR-GATKNL-TRM-2025',
    weight: 560,
    dimensions: { width: 48, height: 35, depth: 38 },
    warrantyInformation: 'Garantía de fabricación 14 días',
    shippingInformation: 'Despacho entre 3 y 5 días hábiles con protección térmica',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios o devoluciones dentro de los primeros 10 días con comprobante',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-07-04T10:00:00.000Z',
      updatedAt: '2025-07-28T19:00:00.000Z',
      barcode: '9988776655446',
      qrCode: 'assets/images/21-alt.png'
    },
    images: [
      'assets/images/21.png',
      'assets/images/21.png'
    ],
    thumbnail: 'assets/images/21.png'
  },
      {
    id: 22,
    title: 'Croquetas premium para perros adultos',
    description: 'Alimento balanceado con proteínas de alta calidad, diseñado para fortalecer el sistema inmunológico y mantener el pelaje brillante. Ideal para perros adultos de tamaño mediano a grande.',
    category: 'snacks-caninos',
    price: 42.70,
    discountPercentage: 10,
    rating: 4.8,
    stock: 60,
    tags: ['comida', 'perros', 'nutrición', 'energía', 'adultos'],
    brand: 'NutriCan',
    sku: 'NTCN-FOOD-ADULT-2025',
    weight: 2500,
    dimensions: { width: 28, height: 45, depth: 12 },
    warrantyInformation: 'Garantía de frescura 15 días',
    shippingInformation: 'Despacho entre 2 y 5 días hábiles con empaque sellado',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días si el empaque está cerrado',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-07-05T11:00:00.000Z',
      updatedAt: '2025-07-28T19:15:00.000Z',
      barcode: '9988776655447',
      qrCode: 'assets/images/22.png'
    },
    images: [
      'assets/images/22.png',
      'assets/images/22.png'
    ],
    thumbnail: 'assets/images/22.png'
  },
      {
    id: 23,
    title: 'Comida premium para gatos adultos — Sabor salmón y arroz',
    description: 'Alimento balanceado con proteína de salmón, arroz integral y prebióticos. Favorece digestión, pelaje brillante y energía sostenida. Ideal para gatos exigentes que buscan nutrición con sabor.',
    category: 'snacks-felinos',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'comida', 'gatos', 'nutrición', 'premium'],
    brand: 'AmigoVet',
    sku: 'AMGV-CATFOOD-SALM-2025',
    weight: 480,
    dimensions: { width: 18, height: 28, depth: 8 },
    warrantyInformation: 'Garantía de frescura 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días si el empaque está sellado',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/23.png'
    },
    images: [
      'assets/images/23.png',
      'assets/images/23.png'
    ],
    thumbnail: 'assets/images/23.png'
  },
      {
    id: 24,
    title: 'Correa de paseo para perros — Seguridad y estilo en cada paso',
    description: 'Correa resistente con agarre acolchado y gancho metálico reforzado. Ideal para paseos seguros y cómodos. Diseño elegante que combina con cualquier arnés o collar. Longitud óptima para control sin restricciones.',
    category: 'accesorios-caninos',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'perros', 'paseo', 'correa', 'seguridad'],
    brand: 'AmigoVet',
    sku: 'AMGV-LEASH-STYL-2025',
    weight: 180,
    dimensions: { width: 3, height: 2, depth: 120 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/24.png'
    },
    images: [
      'assets/images/24.png',
      'assets/images/24.png'
    ],
    thumbnail: 'assets/images/24.png'
  },
      {
    id: 25,
    title: 'Correa con arnés para gatos — Paseo seguro y sin estrés',
    description: 'Arnés ergonómico con ajuste suave y correa liviana de nylon reforzado. Diseñado para gatos sensibles que necesitan seguridad sin incomodidad. Ideal para paseos controlados en exteriores o visitas al veterinario. Incluye cierre rápido y costuras reflectantes.',
    category: 'accesorios-felinos',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'gatos', 'arnés', 'correa', 'paseo', 'seguridad'],
    brand: 'AmigoVet',
    sku: 'AMGV-HARNCAT-WALK-2025',
    weight: 180,
    dimensions: { width: 2.5, height: 3, depth: 120 }, 
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/25.png'
    },
    images: [
      'assets/images/25.png',
      'assets/images/25.png'
    ],
    thumbnail: 'assets/images/25.png'
  },
      {
    id: 26,
    title: 'Ratoncito de juguete para gatos — Estímulo y diversión asegurada',
    description: 'Juguete suave en forma de ratón, con textura felpada y relleno ligero. Estimula el instinto cazador de forma segura y divertida. Ideal para juegos en interiores, reduce el estrés y promueve el ejercicio. Incluye cola de cuerda y sonido sutil al moverlo.',
    category: 'juguetes-felinos',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'gatos', 'juguete', 'ratón', 'diversión'],
    brand: 'AmigoVet',
    sku: 'AMGV-TOY-MOUSE-2025',
    weight: 80,
    dimensions: { width: 6, height: 4, depth: 12 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/26.png'
    },
    images: [
      'assets/images/26.png',
      'assets/images/26.png'
    ],
    thumbnail: 'assets/images/26.png'
  },
      {
    id: 27,
      title: 'Cuerda de juguete para perros — Resistencia y diversión interactiva',
    description: 'Juguete de cuerda trenzada ideal para juegos de tirar, morder y sacudir. Fabricado con algodón resistente y nudos reforzados para soportar mordidas intensas. Promueve el vínculo entre humano y perro, reduce el estrés y fortalece la mandíbula.',
    category: 'juguetes-caninos',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'perros', 'juguete', 'cuerda', 'resistencia'],
    brand: 'AmigoVet',
    sku: 'AMGV-TOY-ROPE-2025',
    weight: 480,
    dimensions: { width: 5, height: 5, depth: 32 }, 
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/27.png'
    },
    images: [
      'assets/images/27.png',
      'assets/images/27.png'
    ],
    thumbnail: 'assets/images/27.png'
  },
  {
    id: 28,
    title: 'Comida para conejos — Mezcla natural de heno, zanahoria y alfalfa',
    description: 'Alimento balanceado para conejos adultos, elaborado con heno timothy, alfalfa y trozos deshidratados de zanahoria. Favorece la digestión, fortalece los dientes y aporta energía. Libre de colorantes y conservantes artificiales.',
    category: 'snacks-felinos',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'conejos', 'comida', 'heno', 'natural'],
    brand: 'AmigoVet',
    sku: 'AMGV-RABFOOD-HAY-2025',
    weight: 480,
    dimensions: { width: 22, height: 30, depth: 10 },
    warrantyInformation: 'Garantía de frescura 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días si el empaque está sellado',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/28.png'
    },
    images: [
      'assets/images/28.png',
      'assets/images/28.png'
    ],
    thumbnail: 'assets/images/28.png'
  },
  {
    id: 29,
    title: 'Comida para hámster — Mix nutritivo con semillas, frutas y pellets',
    description: 'Mezcla premium de semillas naturales, pellets enriquecidos y trozos deshidratados de manzana y zanahoria. Diseñada para hámsters adultos, esta fórmula promueve energía, salud dental y bienestar digestivo. Sin colorantes ni conservantes.',
    category: 'snacks-caninos',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'hámsters', 'comida', 'semillas', 'natural'],
    brand: 'AmigoVet',
    sku: 'AMGV-HAMFOOD-MIX-2025',
    weight: 480,
    dimensions: { width: 18, height: 25, depth: 8 },
    warrantyInformation: 'Garantía de frescura 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días si el empaque está sellado',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/29.png'
    },
    images: [
      'assets/images/29.png',
      'assets/images/29.png'
    ],
    thumbnail: 'assets/images/29.png'
  },
  {
    id: 30,
    title: 'Collar elegante para gatos con joyas incrustadas',
    description: 'Collar decorativo para gatos con incrustaciones de cristales sintéticos y acabado satinado. Ajuste suave y seguro, ideal para ocasiones especiales o sesiones fotográficas. No apto para paseo. Incluye broche metálico y etiqueta grabada.',
    category: 'accesorios-felinos',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'gatos', 'collar', 'elegante', 'joyas', 'moda'],
    brand: 'AmigoVet',
    sku: 'AMGV-CATCOLL-JEWEL-2025',
    weight: 80,
    dimensions: { width: 1.5, height: 1.5, depth: 28 },
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/30.png'
    },
    images: [
      'assets/images/30.png',
      'assets/images/30.png'
    ],
    thumbnail: 'assets/images/30.png'
  },
  {
    id: 31,
    title: 'Collar con joyas incrustadas para perros — Estilo y seguridad en uno',
    description: 'Collar decorativo para perros pequeños y medianos, con incrustaciones de cristales sintéticos y acabado en cuero vegano. Ajuste cómodo y broche metálico reforzado. Ideal para eventos, sesiones fotográficas o paseos con estilo. No apto para uso con correa de tracción intensa.',
    category: 'moda',
    price: 29.90,
    discountPercentage: 8,
    rating: 4.9,
    stock: 45,
    tags: ['mascotas', 'perros', 'collar', 'joyas', 'moda', 'elegancia'],
    brand: 'AmigoVet',
    sku: 'AMGV-DOGCOLL-JEWEL-2025',
    weight: 180,
    dimensions: { width: 2.5, height: 1.5, depth: 40 }, 
    warrantyInformation: 'Garantía de satisfacción 7 días',
    shippingInformation: 'Envío entre 2 y 4 días hábiles',
    availabilityStatus: 'Disponible',
    reviews: [],
    returnPolicy: 'Cambios dentro de los primeros 7 días con boleta',
    minimumOrderQuantity: 1,
    meta: {
      createdAt: '2025-06-27T12:00:00.000Z',
      updatedAt: '2025-07-28T16:00:00.000Z',
      barcode: '9876543210456',
      qrCode: 'assets/images/31.png'
    },
    images: [
      'assets/images/31.png',
      'assets/images/31.png'
    ],
    thumbnail: 'assets/images/31.png'
  },
        ];

        this.route.queryParams.subscribe(params => {
          this.terminoBusqueda = (params['q'] || '').toLowerCase();
          this.actualizarProductosVisibles();
        });
      });

    this.carritoService.carrito$.subscribe(data => {
      this.carrito = data;
    });
  }

  actualizarProductosVisibles(): void {
    const termino = this.terminoBusqueda.trim().toLowerCase();

    if (!termino) {
      this.productosVisibles = [...this.products];
      return;
    }

    this.productosVisibles = this.products.filter(p =>
      p.title.toLowerCase().includes(termino) ||
      p.description.toLowerCase().includes(termino) ||
      p.category.toLowerCase().includes(termino) ||
      p.tags?.some(tag => tag.toLowerCase().includes(termino))
    );
  }

  // Categorías con productos visibles filtrados
  get comidaYPremios(): Producto[] {
    return this.productosVisibles.filter(p =>
      ['snacks-caninos', 'snacks-felinos', 'premios-caninos', 'premios-felinos','comida'].includes(p.category)
    );
  }

  get juguetesYAccesorios(): Producto[] {
    return this.productosVisibles.filter(p =>
      ['juguetes-caninos', 'juguetes-felinos', 'moda-canina', 'moda-felina','juguetes','accesorios'].includes(p.category)
    );
  }

  get limpieza(): Producto[] {
    return this.productosVisibles.filter(p =>
      ['higiene-canina', 'higiene-felina', 'fragancias', 'antipulgas','cuidado'].includes(p.category)
    );
  }

  get collaresYCorreas(): Producto[] {
    return this.productosVisibles.filter(p =>
      ['accesorios-caninos', 'accesorios-felinos','moda','belleza'].includes(p.category)
    );
  }

  get camitasYKennels(): Producto[] {
    return this.productosVisibles.filter(p =>
      ['descanso-mascotas','cama','refugio'].includes(p.category)
    );
  }

  get totalCarrito(): number {
    return this.carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  }

  agregarAlCarrito(producto: Producto): void {
    const nuevoItem: carrito = {
      id: producto.id,
      nombre: producto.title,
      precio: producto.price,
      cantidad: 1,
      imagen: producto.thumbnail || (producto.images?.length ? producto.images[0] : '')
    };

    this.carritoService.agregar(nuevoItem);
    this.productoAgregadoId = producto.id;
    setTimeout(() => this.productoAgregadoId = null, 1000);
  }

  reducirCantidad(item: carrito): void {
    this.carritoService.reducir(item.id);
  }

  eliminarDelCarrito(item: carrito): void {
    this.carritoService.eliminar(item.id);
    this.productoAgregadoId = item.id;
    setTimeout(() => this.productoAgregadoId = null, 1000);
  }

  getItemDelCarrito(id: number): carrito | undefined {
    return this.carrito.find(item => item.id === id);
  }

  trackById(index: number, item: Producto): number {
    return item.id;
  }

  toggleInfo(productId: number): void {
    this.expandedProductId = this.expandedProductId === productId ? null : productId;
  }

  mostrarSeccion(id: string): void {
    this.visibleSeccion = this.visibleSeccion === id ? null : id;
    this.terminoBusqueda = ''; 
    this.actualizarProductosVisibles();
  }
}

