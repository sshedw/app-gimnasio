import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { RoutineService } from '../../../../core/services/routine.service';
import { RoutineStateService } from '../../../../core/services/routine-state.service';

@Component({
  selector: 'app-routines',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './routines.html',
  styleUrl: './routines.scss'
})
export class Routines implements OnInit {
  private routineState = inject(RoutineStateService);
  private routineService = inject(RoutineService);
  private router = inject(Router);

  routines: any[] = [];
  isLoading = false;
  errorMessage = '';
  isDeleting: string | null = null;
  routineToDelete: any = null;
  showDeleteModal = false;

  // 🟩 Toast
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';

  ngOnInit() {
    this.loadRoutines();
  }

  loadRoutines() {
    this.isLoading = true;
    this.routineService.getUserRoutines().subscribe({
      next: (res) => {
        if (res.success) {
          this.routines = res.routines.sort(
            (a: any, b: any) =>
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
        } else {
          this.errorMessage = 'No se pudieron cargar las rutinas.';
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.errorMessage = 'Error al obtener las rutinas.';
      }
    });
  }

  manageRoutine(routine: any) {
    this.routineState.setRoutine(routine);
    this.router.navigate(['/routines/me']);
  }

  openDeleteModal(routine: any) {
    this.routineToDelete = routine;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.routineToDelete = null;
  }

  confirmDelete() {
    if (!this.routineToDelete) return;
    const id = this.routineToDelete._id;
    this.isDeleting = id;

    this.routineService.deleteRoutine(id).subscribe({
      next: () => {
        this.routines = this.routines.filter(r => r._id !== id);
        this.isDeleting = null;
        this.showDeleteModal = false;
        this.showToastMessage('Rutina eliminada correctamente ✅', 'success');
      },
      error: (err) => {
        console.error('Error al eliminar rutina:', err);
        this.isDeleting = null;
        this.showToastMessage('Error al eliminar rutina ❌', 'error');
      }
    });
  }

  createRoutine() {
    this.router.navigate(['/routines/create']);
  }

  // 🟩 Método para mostrar el toast
  showToastMessage(message: string, type: 'success' | 'error') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => (this.showToast = false), 3500); // desaparece en 3.5s
  }

  viewAnalytics(routine: any) {
  this.routineState.setRoutine(routine);
  this.router.navigate(['/analytics']);
}

}
