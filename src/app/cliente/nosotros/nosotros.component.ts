import { Component, OnInit } from '@angular/core';
import {NgClass, NgStyle} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-nosotros',
  imports: [ FormsModule],
  templateUrl: './nosotros.component.html',
  styleUrl: './nosotros.component.css'
})

export class NosotrosComponent {

  toggleButtonStyle() {
    throw new Error('Method not implemented.');
  }

  a= 5;
  b= 5;

  items = [
    { id: 1, name: 'Item 1', value: 10 },
    { id: 2, name: 'Item 2', value: 20 },
    { id: 3, name: 'Item 3', value: 30 }
  ]

  userPermissions: String = "admin"

  canSave: boolean = true;
  isUnchanged: boolean = false;
  isSpecial: boolean = true;

  currentClasses: Record<string, boolean> = {};
  setCurrentClasses() {
  
    this.currentClasses = {
      saveable: this.canSave,
      modified: !this.isUnchanged,
      special: this.isSpecial,
    };
  }

  currentStyles: Record<string, string> = {};
  setCurrentStyles() {
    this.currentStyles = {
      'font-style': this.canSave ? 'italic' : 'normal',
      'font-weight': !this.isUnchanged ? 'bold' : 'normal',
      'font-size': this.isSpecial ? '24px' : '12px',
    };
  }

  abc="Hello World";
}
