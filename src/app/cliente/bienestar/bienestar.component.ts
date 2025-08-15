import { Component, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, TitleCasePipe } from '@angular/common';  
import { TestEmocionalComponent } from '../test/test.component';

@Component({
  selector: 'app-bienestar',
  templateUrl: './bienestar.component.html',
  styleUrls: ['./bienestar.component.css'],
  standalone: true,
  imports: [
    CommonModule,           
    TitleCasePipe,          
    TestEmocionalComponent  
  ]
})
export class BienestarComponent {
  emocionSeleccionada: string | null = null;

  @ViewChild('testEmocional') testEmocional!: ElementRef;

  constructor(private router: Router) {}

  leerMas(): void {
    this.router.navigate(['/blog/bienestar']);
  }

  seleccionarEmocion(emocion: string): void {
    this.emocionSeleccionada = emocion;

    setTimeout(() => {
      if (this.testEmocional) {
        this.testEmocional.nativeElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }
}







