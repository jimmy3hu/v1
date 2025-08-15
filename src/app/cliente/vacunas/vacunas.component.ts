import { Component } from '@angular/core';

@Component({
  selector: 'app-vacunas',
  templateUrl: './vacunas.component.html',
  styleUrls: ['./vacunas.component.css']
})
export class VacunasComponent {
  fechaVacuna: string = '';
  mensajeConfirmacion: string = '';

  agendarVacuna(): void {
    if (this.fechaVacuna) {
      const fecha = new Date(this.fechaVacuna);
      const opciones: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
      const fechaFormateada = fecha.toLocaleDateString('es-PE', opciones);
      this.mensajeConfirmacion = `✅ Vacuna agendada para el ${fechaFormateada}. ¡Tu compañero estará protegido!`;
    } else {
      this.mensajeConfirmacion = '⚠️ Por favor selecciona una fecha.';
    }
  }
}






