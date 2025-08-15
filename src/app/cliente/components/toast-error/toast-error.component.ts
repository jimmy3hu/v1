import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-toast-error',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './toast-error.component.html',
  styleUrls: ['./toast-error.component.css']
})
export class ToastErrorComponent {
  @Input() mensaje = '';
  @Output() cerrar = new EventEmitter<void>();
}





