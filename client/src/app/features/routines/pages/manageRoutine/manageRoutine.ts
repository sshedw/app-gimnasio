import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RoutineStateService } from '../../../../core/services/routine-state.service';
import { ProgressService } from '../../../../core/services/progress.service';

@Component({
  selector: 'app-manage-routine',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manageRoutine.html',
  styleUrl: './manageRoutine.scss'
})
export class ManageRoutine implements OnInit {
  private router = inject(Router);
  private routineState = inject(RoutineStateService);
  private progressService = inject(ProgressService);

  routine: any = null;
  selectedDayIndex = 0;
  currentDate = new Date();
  saving = false;

  toast = {
    show: false,
    type: '', // success | error
    message: ''
  };

  ngOnInit() {
    this.routine = this.routineState.getRoutine();
    if (!this.routine) this.router.navigate(['/routines']);
  }

  selectDay(index: number) {
    this.selectedDayIndex = index;
  }

  toggleCompleted(series: any) {
    series.completed = !series.completed;
  }

  getDayProgress(day: any) {
    const total = day.muscleGroups?.reduce((acc: number, mg: any) =>
      acc + mg.exercises.reduce((a: number, ex: any) =>
        a + ex.series.length, 0), 0) || 0;

    const done = day.muscleGroups?.reduce((acc: number, mg: any) =>
      acc + mg.exercises.reduce((a: number, ex: any) =>
        a + ex.series.filter((s: any) => s.completed).length, 0), 0) || 0;

    return total ? Math.round((done / total) * 100) : 0;
  }

  showToast(type: 'success' | 'error', message: string) {
    this.toast = { show: true, type, message };
    setTimeout(() => (this.toast.show = false), 3000);
  }

  saveProgress() {
    if (!this.routine) return;
    this.saving = true;

    const payload = {
      routine: this.routine._id,
      days: [this.routine.days[this.selectedDayIndex]]
    };

    this.progressService.saveProgress(payload).subscribe({
      next: (res) => {
        this.saving = false;
        this.showToast('success', 'Progreso guardado correctamente 💪');
      },
      error: (err) => {
        this.saving = false;
        console.error(err);
        this.showToast('error', 'Error al guardar progreso ❌');
      }
    });
  }
}
