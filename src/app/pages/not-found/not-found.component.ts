import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgOptimizedImage } from '@angular/common'; 

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterModule, NgOptimizedImage], 
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css']
})
export class NotFoundComponent {}

