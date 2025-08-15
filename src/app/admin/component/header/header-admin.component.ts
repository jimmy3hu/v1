import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, UsuarioSession } from '../../../auth/auth.service';
import { CarritoService } from '../../../cliente/carrito/carritoservice';
import { carrito } from '../../../cliente/carrito/carrito.model';

@Component({
  selector: 'app-header-admin',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './header-admin.component.html',
  styleUrls: ['./header-admin.component.css']
})
export class HeaderAdminComponent implements OnInit {
  @Output() buscar = new EventEmitter<string>(); 

  totalItems: number = 0;
  totalPrecio: number = 0;
  carrito: carrito[] = [];
  terminoBusqueda: string = '';
  usuario: UsuarioSession | null = null;
  mostrarDropdown: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    // 🧠 Suscripción al usuario autenticado
    this.authService.usuario$.subscribe(data => {
      this.usuario = data;
    });

    // 🛒 Suscripción al carrito
    this.carritoService.carrito$.subscribe(data => {
      this.carrito = data;
      this.totalItems = data.reduce((acc, item) => acc + item.cantidad, 0);
      this.totalPrecio = this.carritoService.getTotal();
    });
  }

  verCarrito(): void {
    this.mostrarDropdown = !this.mostrarDropdown;
  }

  get formattedTotal(): string {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
      minimumFractionDigits: 2
    }).format(this.totalPrecio);
  }

  buscarEnProductos(event: Event): void {
    event.preventDefault();
    const termino = this.terminoBusqueda.trim().toLowerCase();

    if (termino) {
      this.router.navigate(['/productos'], {
        queryParams: { q: termino }
      });
    }
  }

  cerrarSesion(): void {
    this.authService.cerrarSesion();
    this.usuario = null;
    this.router.navigate(['/login']);
  }

  eliminarDelCarrito(id: number): void {
    this.carritoService.eliminar(id);
  }

  reducirCantidad(id: number): void {
    this.carritoService.reducir(id);
  }
}
