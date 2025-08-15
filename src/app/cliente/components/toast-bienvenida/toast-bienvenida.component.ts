import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon'; 

@Component({
  selector: 'app-toast-bienvenida',
  standalone: true,
  imports: [MatIconModule], 
  templateUrl: './toast-bienvenida.component.html',
  styleUrls: ['./toast-bienvenida.component.css']
})
export class ToastBienvenidaComponent {
  @Input() nombre: string = 'Usuario';
  @Input() rol_id?: number;

  get mensajePersonalizado(): string {
    if (this.rol_id === 1) return `👩‍💼 Bienvenida, Admin ${this.nombre}`;
    if (this.rol_id === 2) return `👩‍⚕️ Bienvenida, Dra. ${this.nombre}`;
    return `🐾 Bienvenido, ${this.nombre}`;
  }
}


