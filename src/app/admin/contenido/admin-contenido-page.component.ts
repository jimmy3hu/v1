import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';   

@Component({
  selector: 'app-admin-contenido-page',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './admin-contenido-page.component.html',
  styleUrls: ['./admin-contenido-page.component.css']
})
export class AdminContenidoPageComponent implements OnInit {
  contenidos = [
    { titulo: 'Bienvenida', texto: '¡Gracias por confiar en AmigoVet!' },
    { titulo: 'Misión', texto: 'Brindar atención emocional y médica a cada mascota.' },
    { titulo: 'Valores', texto: 'Empatía, precisión clínica y seguridad digital.' }
  ];

  ngOnInit(): void {
   
  }

  guardar(): void {
    console.log('Contenido actualizado:', this.contenidos);
    
  }
}
