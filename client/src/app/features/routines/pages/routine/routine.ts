import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-routines',
  imports: [CommonModule],
  templateUrl: './routine.html',
  styleUrl: './routine.scss'
})
export class Routine {

     
  showModal: boolean = false; // Controla la visibilidad del modal

  openModal() {
    this.showModal = true;
    document.body.style.overflow = 'hidden'; // Bloquea scroll del fondo
  }

  closeModal() {
    this.showModal = false;
    document.body.style.overflow = 'auto'; // Restaura scroll
  }

}
