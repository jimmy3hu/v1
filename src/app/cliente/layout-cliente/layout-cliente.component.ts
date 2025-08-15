import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderClienteComponent } from '../components/header/header-cliente.component';
import { FooterClienteComponent } from '../components/footer/footer-cliente.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout-cliente',
  standalone: true,
  imports: [
    HeaderClienteComponent,
    CommonModule,
    FooterClienteComponent,
    RouterOutlet, 
  ],
  templateUrl: './layout-cliente.component.html',
  styleUrls: ['./layout-cliente.component.css'],
  encapsulation: ViewEncapsulation.None 
})
export class LayoutClienteComponent {rol: string = 'cliente';}
