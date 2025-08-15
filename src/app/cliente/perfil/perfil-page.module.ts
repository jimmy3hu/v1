import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// 🧩 Componentes standalone
import { PerfilPageComponent } from './perfil-page.component';
import { MascotasListComponent } from './secciones/mascotas-list/mascotas-list.component';
import { VacunasPanelComponent } from './secciones/vacunas-panel/vacunas-panel.component';
import { ExamenesPanelComponent } from './secciones/examenes-panel/examenes-panel.component';
import { CirugiasPanelComponent } from './secciones/cirugias-panel/cirugias-panel.component';

// 🎨 Angular Material
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatTabsModule,
    MatIconModule,
    MatProgressSpinnerModule,

    // 🧩 Componentes standalone
    PerfilPageComponent,
    MascotasListComponent,
    VacunasPanelComponent,
    ExamenesPanelComponent,
    CirugiasPanelComponent
  ],
  exports: [
    PerfilPageComponent
  ]
})
export class PerfilPageModule {}
