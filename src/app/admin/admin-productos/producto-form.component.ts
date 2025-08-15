import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './producto-form.component.html',
  styleUrls: ['./producto-form.component.css']
})
export class ProductoFormComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      category: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(0)]],
      stock: [null],
      brand: [''],
      sku: [''],
      weight: [null],
      thumbnail: [''],
      warrantyInformation: [''],
      shippingInformation: [''],
      dimensions: this.fb.group({
        width: [null],
        height: [null],
        depth: [null]
      })
    });
  }

  guardar(): void {
    if (this.form.valid) {
      const producto = this.form.value;
      console.log('Producto guardado:', producto);
      // Aquí podrías emitir el producto o enviarlo al backend
    } else {
      this.form.markAllAsTouched();
    }
  }
}
