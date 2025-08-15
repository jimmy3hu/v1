import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nutricion',
  templateUrl: './nutricion.component.html',
  styleUrls: ['./nutricion.component.css']
})
export class NutricionComponent {
  constructor(private router: Router) {}

  irAServicios() {
    this.router.navigate(['/servicios']);
  }
}




