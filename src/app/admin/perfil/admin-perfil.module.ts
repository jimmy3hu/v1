import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AdminPerfilPageComponent } from './admin-perfil-page.component';

@NgModule({
  imports: [
    RouterModule,
    AdminPerfilPageComponent 
  ],
  exports: [AdminPerfilPageComponent] 
})
export class AdminPerfilModule {}



