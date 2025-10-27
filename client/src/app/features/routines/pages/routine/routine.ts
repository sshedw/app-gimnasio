import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { RoutineStateService } from '../../../../core/services/routine-state.service';

@Component({
  selector: 'app-routine',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './routine.html',
  styleUrl: './routine.scss'
})
export class Routine implements OnInit {
  private routineState = inject(RoutineStateService);
  private router = inject(Router);

  routine: any = null;

  ngOnInit() {
    this.routine = this.routineState.getRoutine();
    if (!this.routine) this.router.navigate(['/routines']);
  }

  goBack() {
    this.router.navigate(['/routines']);
  }
  getDayTypeLabel(type: string): string {
  switch (type) {
    case 'training':
      return 'Día de entreno';
    case 'active_rest':
      return 'Día de descanso activo';
    case 'rest':
      return 'Día de descanso completo';
    default:
      return 'Desconocido';
  }
}
goToManage() {
  this.routineState.setRoutine(this.routine);
  this.router.navigate(['/routines/manage']);
}


}
