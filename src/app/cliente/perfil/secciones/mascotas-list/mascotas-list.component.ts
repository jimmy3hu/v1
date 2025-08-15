import {
  Component,
  Input,
  Output,
  EventEmitter,
  AfterViewInit,
  ViewChildren,
  ElementRef,
  QueryList
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mascota } from '../mascota.model';

@Component({
  selector: 'app-mascotas-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mascotas-list.component.html',
  styleUrls: ['./mascotas-list.component.css']
})
export class MascotasListComponent implements AfterViewInit {
  @Input() mascotas?: Mascota[];
  @Output() editar = new EventEmitter<Mascota>();

  @ViewChildren('fotoMascota') fotosMascotas!: QueryList<ElementRef<HTMLImageElement>>;

  get mascotasSeguras(): Mascota[] {
    return this.mascotas ?? [];
  }

  editarMascota(mascota: Mascota): void {
    this.editar.emit(mascota);
  }

  ngAfterViewInit(): void {
    this.fotosMascotas.forEach((imgRef) => {
      const img = imgRef.nativeElement;

      // Esperar a que la imagen se cargue completamente
      if (img.complete && img.naturalWidth && img.naturalHeight) {
        const ratio = img.naturalWidth / img.naturalHeight;
        img.style.aspectRatio = `${ratio}`;

        // Si es muy vertical, aplicar clase decorativa
        if (ratio < 0.8) {
          img.classList.add('vertical-foto');
        }
      } else {
        // En caso de que aún no esté cargada, esperar
        img.onload = () => {
          const ratio = img.naturalWidth / img.naturalHeight;
          img.style.aspectRatio = `${ratio}`;
          if (ratio < 0.8) {
            img.classList.add('vertical-foto');
          }
        };
      }
    });
  }
}





