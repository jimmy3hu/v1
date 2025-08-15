import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderAdminComponent } from '../../admin/component/header/header-admin.component';
import { FooterAdminComponent } from '../../admin/component/footer/footer-admin.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout-admin',
  standalone: true,
  imports: [
    HeaderAdminComponent,
    CommonModule,
    FooterAdminComponent,
    RouterOutlet, 
  ],
  templateUrl: './layout-admin.component.html',
  styleUrls: ['./layout-admin.component.css'],
  encapsulation: ViewEncapsulation.None 
})
export class LayoutAdminComponent {
  rol: string = 'admin'; // o dinámico si lo obtenés de un servicio
}