import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { RoutineService } from '../../../../core/services/routine.service';

@Component({
  selector: 'app-routines',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './routines.html',
  styleUrl: './routines.scss'
})
export class Routines implements OnInit {
  private routineService = inject(RoutineService);
  private router = inject(Router);

  routines: any[] = [];
  isLoading = false;
  errorMessage = '';
  isDeleting: string | null = null; // id de rutina que se está borrando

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

  // Navegar a detalle
  goToRoutine(routineId: string) {
    this.router.navigate(['/routines', routineId]);
  }

  // Eliminar rutina
  deleteRoutine(id: string) {
    const confirmDelete = confirm('¿Seguro que deseas eliminar esta rutina?');
    if (!confirmDelete) return;

    this.isDeleting = id;
    this.routineService.deleteRoutine(id).subscribe({
      next: (res) => {
        this.routines = this.routines.filter(r => r._id !== id);
        this.isDeleting = null;
      },
      error: (err) => {
        console.error('Error al eliminar rutina:', err);
        this.isDeleting = null;
      }
    });
  }

  // Navegar a crear rutina
  goToCreate() {
    this.router.navigate(['/routines/create']);
  }
}
