import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { RoutineService } from '../../../../core/services/routine.service';

type Series = { number: number; repetitions: number; weight?: number; restTime?: number; rir?: number; };
type Exercise = { name: string; description?: string; notes?: string; series: Series[]; };
type MuscleGroup = { name: string; exercises: Exercise[]; };
type Day = {
  dayName: string;
  type: 'training' | 'active_rest' | 'rest';
  muscleGroups: MuscleGroup[];
  activities?: { name: string; duration: number; intensity: 'low'|'medium'|'high' }[];
};
type Routine = {
  name: string;
  progressiveOverload: { enabled: boolean; increaseEveryWeeks: number; percentageIncrease: number; };
  days: Day[];
};

@Component({
  selector: 'app-manage-routine',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './manageRoutine.html',
  styleUrl: './manageRoutine.scss'
})
export class ManageRoutine implements OnInit {
  private routineService = inject(RoutineService);
  private router = inject(Router);

  routine: Routine = {
    name: '',
    progressiveOverload: { enabled: false, increaseEveryWeeks: 4, percentageIncrease: 2.5 },
    days: []
  };

  openDayIndex: number | null = null;
  openGroup: Record<string, boolean> = {};
  saving = false;
  toast: { show: boolean; type: 'success'|'error'; msg: string } = { show:false, type:'success', msg:'' };

  dayOptions = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'] as const;
  intensityOptions = ['low','medium','high'] as const;

  ngOnInit() {
    const draft = localStorage.getItem('routine_draft');
    if (draft) { try { this.routine = JSON.parse(draft); } catch {} }
  }

  // Helpers
  getTypeLabel(t: Day['type']) { return t==='training' ? 'Entreno' : t==='active_rest' ? 'Descanso Activo' : 'Descanso'; }
  key(di:number, gi:number) { return `${di}-${gi}`; }
  autosave(){ localStorage.setItem('routine_draft', JSON.stringify(this.routine)); }
  showToast(type:'success'|'error', msg:string){ this.toast={show:true,type,msg}; setTimeout(()=>this.toast.show=false,2800); }

  // Days
  addDay(dayName: string, type: Day['type']) {
    if (!dayName) return this.showToast('error','Selecciona un nombre de día.');
    const day: Day = { dayName, type, muscleGroups: [], activities: type==='active_rest'?[]:undefined };
    this.routine.days.push(day); this.autosave();
    this.openDayIndex = this.routine.days.length-1;
  }
  toggleDay(di:number){ this.openDayIndex = this.openDayIndex===di ? null : di; }
  duplicateDay(di:number){ const copy: Day = JSON.parse(JSON.stringify(this.routine.days[di])); copy.dayName += ' (Copia)'; this.routine.days.splice(di+1,0,copy); this.openDayIndex=di+1; this.autosave(); }
  removeDay(di:number){ this.routine.days.splice(di,1); if(this.openDayIndex===di) this.openDayIndex=null; this.autosave(); }

  // Groups
  addGroup(di:number, name:string){ if(!name?.trim()) return;
    this.routine.days[di].muscleGroups.push({ name: name.trim(), exercises: [] });
    this.openGroup[this.key(di, this.routine.days[di].muscleGroups.length-1)] = true; this.autosave();
  }
  toggleGroup(di:number, gi:number){ const k=this.key(di,gi); this.openGroup[k]=!this.openGroup[k]; }
  removeGroup(di:number, gi:number){ this.routine.days[di].muscleGroups.splice(gi,1); delete this.openGroup[this.key(di,gi)]; this.autosave(); }

  // Exercises
  addExercise(di:number, gi:number, name:string, desc?:string, notes?:string){
    if(!name?.trim()) return;
    this.routine.days[di].muscleGroups[gi].exercises.push({ name:name.trim(), description:desc?.trim(), notes:notes?.trim(), series: [] });
    this.autosave();
  }
  removeExercise(di:number, gi:number, ei:number){ this.routine.days[di].muscleGroups[gi].exercises.splice(ei,1); this.autosave(); }

  // Series
  addSeries(di:number, gi:number, ei:number, reps:number, weight?:number, rest?:number, rir?:number){
    if(!reps || reps<1) return this.showToast('error','Las repeticiones deben ser ≥ 1.');
    const ex = this.routine.days[di].muscleGroups[gi].exercises[ei];
    const next = (ex.series.at(-1)?.number ?? 0) + 1;
    ex.series.push({ number: next, repetitions: reps, weight, restTime: rest, rir });
    this.autosave();
  }
  copyLastSeries(di:number, gi:number, ei:number){
    const ex = this.routine.days[di].muscleGroups[gi].exercises[ei];
    const last = ex.series.at(-1); if(!last) return this.showToast('error','No hay series para copiar.');
    ex.series.push({ ...last, number: last.number + 1 }); this.autosave();
  }
  removeSeries(di:number, gi:number, ei:number, si:number){
    const ex = this.routine.days[di].muscleGroups[gi].exercises[ei];
    ex.series.splice(si,1); ex.series.forEach((s,i)=>s.number=i+1); this.autosave();
  }

  // Save
  validateRoutine(): string | null {
    if (!this.routine.name.trim()) return 'Ponle un nombre a la rutina.';
    if (!this.routine.days.length) return 'Agrega al menos un día.';
    for (const d of this.routine.days) {
      if (d.type==='rest' && ((d.muscleGroups?.length||0)>0 || (d.activities?.length||0)>0)) return `El día ${d.dayName} es de descanso total.`;
      if (d.type==='active_rest' && (d.muscleGroups?.length||0)>0) return `El día ${d.dayName} es descanso activo: no debe tener grupos musculares.`;
    }
    return null;
  }

  saveRoutine() {
    const err = this.validateRoutine(); if (err) return this.showToast('error', err);
    this.saving = true;
    this.routineService.createRoutine(this.routine).subscribe({
      next: () => {
        this.saving = false;
        localStorage.removeItem('routine_draft');
        this.showToast('success','Rutina creada correctamente.');
        setTimeout(()=> this.router.navigate(['/routines']), 600);
      },
      error: (e) => {
        this.saving = false;
        this.showToast('error', e?.error?.message || 'Error al crear la rutina.');
      }
    });
  }
  addDayFromUI(dayName: HTMLSelectElement, dayType: HTMLSelectElement) {
  if (!dayName.value) return;
  this.addDay(dayName.value as string, dayType.value as any);
  dayName.value = '';
}

editingSeries: any = null; // referencia a la serie actualmente en edición

startEditSeries(series: any) {
  this.editingSeries = series; // referencia directa
}

saveSeriesEdit() {
  this.editingSeries = null; // sale del modo edición
  this.autosave(); // guarda automáticamente
}

cancelSeriesEdit() {
  this.editingSeries = null;
}

toggleProgressiveOverload() {
  this.routine.progressiveOverload.enabled = !this.routine.progressiveOverload.enabled;
  this.autosave();
}




}
