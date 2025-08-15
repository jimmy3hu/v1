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
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Usuario } from './usuario.model';

@Component({
  selector: 'app-perfil-usuario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './perfil-usuario.component.html',
  styleUrls: ['./perfil-usuario.component.css']
})
export class PerfilUsuarioComponent implements OnChanges {
  @Input() usuario: Usuario | null = null;
  @Input() modoEdicion: boolean = false;

  @Output() editar = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<Usuario>();
  @Output() cancelar = new EventEmitter<void>();

  @ViewChild('inputFoto') inputFoto!: ElementRef<HTMLInputElement>;

  perfilForm!: FormGroup;
  mensajeCumple = '';
  saludoEstadoCivil = '';
  hoverFoto = false;

  constructor(private fb: FormBuilder) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['usuario'] && this.usuario) {
      this.inicializarFormulario();
      this.generarMensajesEmocionales();
    }

    if (changes['modoEdicion'] && this.perfilForm) {
      this.modoEdicion ? this.perfilForm.enable() : this.perfilForm.disable();
    }
  }

  inicializarFormulario(): void {
    const datos = this.extraerDatosUsuario(this.usuario!);

    if (!this.perfilForm) {
      this.perfilForm = this.fb.group({
        nombre: [datos.nombre],
        correo: [datos.correo, Validators.email],
        telefono: [datos.telefono],
        direccion: [datos.direccion],
        fotoPerfil: [datos.fotoPerfil],
        fechaNacimiento: [datos.fechaNacimiento],
        dni: [datos.dni, [Validators.maxLength(12)]],
        estadoCivil: [datos.estadoCivil]
      });
    } else {
      this.perfilForm.patchValue(datos);
    }

    if (!this.modoEdicion) {
      this.perfilForm.disable();
    }
  }

  onEditar(): void {
    this.editar.emit();
  }

  onCancelar(): void {
    if (this.usuario && this.perfilForm) {
      this.perfilForm.patchValue(this.extraerDatosUsuario(this.usuario));
      this.perfilForm.markAsUntouched();
    }
    this.cancelar.emit();
  }

  onGuardar(): void {
    if (this.perfilForm && this.usuario) {
      const valores = this.perfilForm.getRawValue();
      const usuarioActualizado: Usuario = {
        ...this.usuario,
        ...valores,
        fotoUrl: valores.fotoPerfil
      };
      this.guardar.emit(usuarioActualizado);
    }
  }

  subirFoto(): void {
    this.inputFoto?.nativeElement.click();
  }

  onFotoSeleccionada(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.perfilForm.patchValue({ fotoPerfil: reader.result });
      };
      reader.readAsDataURL(file);
    }
  }

  generarMensajesEmocionales(): void {
    const cumple = this.usuario?.fechaNacimiento
      ? new Date(this.usuario.fechaNacimiento)
      : null;
    const hoy = new Date();

    this.mensajeCumple =
      cumple &&
      hoy.getMonth() === cumple.getMonth() &&
      hoy.getDate() === cumple.getDate()
        ? `🎉 ¡Feliz cumpleaños, ${this.usuario?.nombre}! Que tengas un día lleno de cariño.`
        : '';

    const estado = this.usuario?.estadoCivil;
    this.saludoEstadoCivil = {
      Casado: 'Esperamos que tú y tu familia estén bien 🏡',
      Soltero: 'Tu independencia nos inspira 🐾',
      Viudo: 'Gracias por confiar en nosotros en cada etapa ❤️',
      Divorciado: 'Cada nuevo comienzo merece cuidado 🌱',
      Otro: 'Tu historia es única y nos honra acompañarte 🌈'
    }[estado ?? ''] ?? '';
  }

  private extraerDatosUsuario(usuario: Usuario): any {
    return {
      nombre: usuario.nombre ?? '',
      correo: usuario.correo ?? '',
      telefono: usuario.telefono ?? '',
      direccion: usuario.direccion ?? '',
      fotoPerfil: usuario.fotoUrl ?? '',
      fechaNacimiento: usuario.fechaNacimiento ?? '',
      dni: usuario.dni ?? '',
      estadoCivil: usuario.estadoCivil ?? ''
    };
  }

  get camposUsuario() {
    return [
      { label: 'Correo electrónico', valor: this.usuario?.correo, fallback: ' No registrado' },
      { label: 'Número de teléfono', valor: this.usuario?.telefono, fallback: 'No registrado' },
      { label: 'Dirección', valor: this.usuario?.direccion, fallback: 'No registrada' },
      { label: 'Fecha de nacimiento', valor: this.usuario?.fechaNacimiento, fallback: 'No registrada' },
      { label: 'DNI / Documento', valor: this.usuario?.dni, fallback: 'No registrado' },
      { label: 'Estado civil', valor: this.usuario?.estadoCivil, fallback: 'No registrado' }
    ];
  }

  get conejitoSaltarin(): boolean {
    return this.modoEdicion
      ? this.perfilForm?.touched || this.perfilForm?.dirty
      : true;
  }
}








