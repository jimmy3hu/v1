import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-test-emocional',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.css']
})
export class TestEmocionalComponent implements OnInit {
  @Input() emocion: string | null = null;

  @ViewChild('testForm') testForm!: NgForm; 

  preguntas: any[] = [];
  respuestas: number[] = [];
  resultado: { titulo: string; descripcion: string } | null = null;

  ngOnInit(): void {
    this.cargarPreguntasPorEmocion(this.emocion);
  }

  cargarPreguntasPorEmocion(emocion: string | null): void {
    switch (emocion) {
      case 'feliz':
        this.preguntas = [
          {
            texto: '¿Tu mascota juega y se acerca con confianza?',
            opciones: [
              { texto: 'Sí, todo el tiempo', valor: 0 },
              { texto: 'A veces', valor: 1 },
              { texto: 'No mucho', valor: 2 }
            ]
          },
          {
            texto: '¿Come bien y descansa tranquilo?',
            opciones: [
              { texto: 'Sí', valor: 0 },
              { texto: 'Regular', valor: 1 },
              { texto: 'No', valor: 2 }
            ]
          }
        ];
        break;

      case 'estres':
        this.preguntas = [
          {
            texto: '¿Tu mascota jadea o destruye objetos sin razón?',
            opciones: [
              { texto: 'Sí, frecuentemente', valor: 2 },
              { texto: 'A veces', valor: 1 },
              { texto: 'No', valor: 0 }
            ]
          },
          {
            texto: '¿Se esconde o vocaliza en exceso?',
            opciones: [
              { texto: 'Sí', valor: 2 },
              { texto: 'Ocasionalmente', valor: 1 },
              { texto: 'No', valor: 0 }
            ]
          }
        ];
        break;

      case 'miedo':
        this.preguntas = [
          {
            texto: '¿Tiembla o evita el contacto físico?',
            opciones: [
              { texto: 'Sí', valor: 2 },
              { texto: 'A veces', valor: 1 },
              { texto: 'No', valor: 0 }
            ]
          },
          {
            texto: '¿Se orina o muestra agresividad defensiva?',
            opciones: [
              { texto: 'Sí', valor: 2 },
              { texto: 'Ocasionalmente', valor: 1 },
              { texto: 'No', valor: 0 }
            ]
          }
        ];
        break;

      default:
        this.preguntas = [
          {
            texto: '¿Tu mascota ha cambiado su apetito o sueño?',
            opciones: [
              { texto: 'Sí, bastante', valor: 2 },
              { texto: 'Un poco', valor: 1 },
              { texto: 'No', valor: 0 }
            ]
          },
          {
            texto: '¿Notas comportamientos repetitivos o destructivos?',
            opciones: [
              { texto: 'Sí, muy seguido', valor: 2 },
              { texto: 'A veces', valor: 1 },
              { texto: 'No', valor: 0 }
            ]
          },
          {
            texto: '¿Tu mascota se aísla o está hiperactiva sin razón?',
            opciones: [
              { texto: 'Sí', valor: 2 },
              { texto: 'Ocasionalmente', valor: 1 },
              { texto: 'No', valor: 0 }
            ]
          }
        ];
        break;
    }

    this.respuestas = new Array(this.preguntas.length).fill(null);
    this.resultado = null;
  }

  evaluarEstado(): void {
    const total = this.respuestas.reduce((acc, val) => acc + val, 0);

    if (total >= 4) {
      this.resultado = {
        titulo: 'Tu mascota podría estar estresada 😟',
        descripcion: 'Te recomendamos una consulta con nuestros veterinarios para evaluar su bienestar emocional.'
      };
    } else if (total >= 2) {
      this.resultado = {
        titulo: 'Tu mascota muestra señales leves de ansiedad 😐',
        descripcion: 'Observa su comportamiento y crea rutinas tranquilas. Si persiste, agenda una cita en AmigoVet.'
      };
    } else {
      this.resultado = {
        titulo: 'Tu mascota parece estar emocionalmente estable 😊',
        descripcion: '¡Sigue cuidándola con amor y atención! El bienestar emocional también se refuerza con juegos, paseos y cariño.'
      };
    }

    // ✅ Limpiar respuestas visualmente
    if (this.testForm) {
      this.testForm.resetForm();
    }

    // ✅ Reiniciar array de respuestas
    this.respuestas = new Array(this.preguntas.length).fill(null);

    // ✅ Ocultar resultado
    setTimeout(() => {
      this.resultado = null;
    }, 10000);
  }
}




