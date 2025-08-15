import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  constructor(private toastr: ToastrService) {}

  success(mensaje: string, titulo: string = 'Éxito'): void {
    this.toastr.success(mensaje, titulo, {
      timeOut: 3000,
      progressBar: true,
      closeButton: true
    });
  }

  error(mensaje: string, titulo: string = 'Error'): void {
    this.toastr.error(mensaje, titulo, {
      timeOut: 4000,
      progressBar: true,
      closeButton: true
    });
  }

  warning(mensaje: string, titulo: string = 'Advertencia'): void {
    this.toastr.warning(mensaje, titulo, {
      timeOut: 3500,
      progressBar: true,
      closeButton: true
    });
  }

  info(mensaje: string, titulo: string = 'Información'): void {
    this.toastr.info(mensaje, titulo, {
      timeOut: 3000,
      progressBar: true,
      closeButton: true
    });
  }
}

