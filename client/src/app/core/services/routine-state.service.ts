import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RoutineStateService {
  private selectedRoutine: any = null;

  setRoutine(routine: any) {
    this.selectedRoutine = routine;
  }

  getRoutine() {
    return this.selectedRoutine;
  }

  clearRoutine() {
    this.selectedRoutine = null;
  }
}
