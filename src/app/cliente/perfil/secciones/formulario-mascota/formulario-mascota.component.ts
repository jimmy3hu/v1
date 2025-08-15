import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ViewChild,
  ElementRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Mascota } from '../mascota.model';

@Component({
  selector: 'app-formulario-mascota',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario-mascota.component.html',
  styleUrls: ['./formulario-mascota.component.css']
})
export class FormularioMascotaComponent implements OnChanges {
  @Input() mascota?: Mascota;
  @Output() guardar = new EventEmitter<Mascota>();
  @Output() cancelar = new EventEmitter<void>();

  @ViewChild('imagenPreview') imagenPreviewRef?: ElementRef<HTMLImageElement>;

  previewUrl: string | null = null;
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      especie: ['', Validators.required],
      raza: [''],
      sexo: ['Otro', Validators.required],
      edad: [null],
      peso: [null],
      foto: ['']
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['mascota'] && this.mascota) {
      this.form.patchValue({ ...this.mascota });
      this.previewUrl = this.mascota.fotoUrl ?? null;
    }
  }

  onFotoSeleccionada(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result as string;
        this.form.patchValue({ foto: this.previewUrl });

        setTimeout(() => {
          const img = this.imagenPreviewRef?.nativeElement;
          if (img?.naturalWidth && img?.naturalHeight) {
            const ratio = img.naturalWidth / img.naturalHeight;
            img.style.aspectRatio = `${ratio}`;
          }
        }, 50);
      };
      reader.readAsDataURL(file);
    }
  }

  submit(): void {
    if (this.form.valid) {
      const mascotaFinal: Mascota = {
        id: this.mascota?.id ?? crypto.randomUUID(),
        ...this.form.value
      };
      this.guardar.emit(mascotaFinal);
      this.form.reset();
      this.previewUrl = null;
    } else {
      this.form.markAllAsTouched();
    }
  }

  cancelarEdicion(): void {
    this.cancelar.emit();
    this.form.reset();
    this.previewUrl = null;
  }
}



