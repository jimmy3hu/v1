import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']
})
export class CustomerComponent implements OnInit {
  customerForm!: FormGroup;
  showSuccessMessage: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.customerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      petName: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.customerForm.valid) {
      this.sendReservation().subscribe(() => {
        this.showSuccessMessage = true;

        // Reinicio semántico del formulario
        this.customerForm.reset();

        // Reinicio visual forzado para evitar autofill persistente
        setTimeout(() => {
          const inputs = document.querySelectorAll('input, select, textarea');
          inputs.forEach((el: any) => {
            el.value = '';
          });
        });

        // Oculta el mensaje de éxito tras unos segundos
        setTimeout(() => {
          this.showSuccessMessage = false;
        }, 3000);
      });
    }
  }

  sendReservation(): Observable<any> {
    // Simulación de éxito emocional con retardo
    return of(true).pipe(delay(500));
  }
}



