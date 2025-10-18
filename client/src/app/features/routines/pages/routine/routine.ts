import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-routine',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './routine.html',
  styleUrls: ['./routine.scss']
})
export class Routine {
  showEditModal: boolean = false;
  showAddModal: boolean = false;

  openEditModal(): void {
    this.showEditModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeEditModal(): void {
    this.showEditModal = false;
    document.body.style.overflow = 'auto';
  }

  openAddModal(): void {
    this.showAddModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeAddModal(): void {
    this.showAddModal = false;
    document.body.style.overflow = 'auto';
  }
}
