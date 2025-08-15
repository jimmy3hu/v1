import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from './products.model';

@Component({
  selector: 'app-productos-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos-table.component.html',
  styleUrls: ['./productos-table.component.css']
})
export class ProductosTableComponent {
  @Input() productos: Producto[] = [];

  editar(producto: Producto): void {
    console.log('Editar producto:', producto);
    // Aquí podrías navegar al formulario o abrir un modal
  }

  eliminar(producto: Producto): void {
    console.log('Eliminar producto:', producto);
    // Aquí podrías emitir un evento o llamar al servicio
  }
}
