import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { RoutineService } from '../../../../core/services/routine.service';

type Series = {
  number: number;
  repetitions: number;
  weight?: number;
  restTime?: number;
  rir?: number;
};

type Exercise = {
  name: string;
  description?: string;
  notes?: string;
  series: Series[];
};

type MuscleGroup = {
  name: string;
  exercises: Exercise[];
};

type Day = {
  dayName: string;
  type: 'training' | 'active_rest' | 'rest';
  muscleGroups: MuscleGroup[];
  activities?: { name: string; duration: number; intensity: 'low'|'medium'|'high' }[];
};

type Routine = {
  name: string;
  progressiveOverload: {
    enabled: boolean;
    increaseEveryWeeks: number;
    percentageIncrease: number;
  };
  days: Day[];
};

@Component({
  selector: 'app-manage-routine',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './createRoutine.html',
  styleUrl: './createRoutine.scss'
})
export class createRoutine implements OnInit {

  private routineService = inject(RoutineService);
  private router = inject(Router);

  routine: Routine = {
    name: '',
    progressiveOverload: {
      enabled: false,
      increaseEveryWeeks: 4,
      percentageIncrease: 2.5
    },
    days: []
  };

  openDayIndex: number | null = null;
  openGroup: Record<string, boolean> = {};
  saving = false;

  toast = {
    show: false,
    type: 'success' as 'success' | 'error',
    msg: ''
  };

  dayOptions = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
  intensityOptions = ['low','medium','high'];

  editingSeries: any = null;

  ngOnInit() {
    const draft = localStorage.getItem('routine_draft');
    if (draft) {
      try { this.routine = JSON.parse(draft); } catch {}
    }
  }

  // =====================
  // 🧠 HELPERS
  // =====================
  autosave() {
    localStorage.setItem('routine_draft', JSON.stringify(this.routine));
  }

  showToast(type: 'success' | 'error', msg: string) {
    this.toast = { show: true, type, msg };
    setTimeout(() => this.toast.show = false, 2500);
  }

  getTypeLabel(t: Day['type']) {
    return t === 'training' ? 'Entreno'
      : t === 'active_rest' ? 'Descanso Activo'
      : 'Descanso';
  }

  key(di:number, gi:number) {
    return `${di}-${gi}`;
  }

  // =====================
  // 📅 DAYS
  // =====================
  addDay(dayName: string, type: Day['type']) {
    if (!dayName) return this.showToast('error','Selecciona un día');

    this.routine.days.push({
      dayName,
      type,
      muscleGroups: [],
      activities: type === 'active_rest' ? [] : undefined
    });

    this.openDayIndex = this.routine.days.length - 1;
    this.autosave();
  }

  addDayFromUI(dayName: HTMLSelectElement, dayType: HTMLSelectElement) {
    if (!dayName.value) return;
    this.addDay(dayName.value, dayType.value as any);
    dayName.value = '';
  }

  toggleDay(di:number) {
    this.openDayIndex = this.openDayIndex === di ? null : di;
  }

  removeDay(di:number) {
    this.routine.days.splice(di,1);
    this.autosave();
  }

  duplicateDay(di:number) {
    const copy = JSON.parse(JSON.stringify(this.routine.days[di]));
    copy.dayName += ' (Copia)';
    this.routine.days.splice(di+1, 0, copy);
    this.autosave();
  }

  // =====================
  // 🧠 SMART INPUT
  // =====================
  parseExerciseInput(input: string) {
    const lower = input.toLowerCase();

    const setsReps = lower.match(/(\d+)\s*x\s*(\d+)/);
    const weight = lower.match(/(\d+)\s*kg/);
    const rir = lower.match(/rir\s*(\d+)/);
    const rest = lower.match(/(\d+)\s*s/);

    const name = input
      .replace(/(\d+\s*x\s*\d+)/gi, '')
      .replace(/(\d+\s*kg)/gi, '')
      .replace(/rir\s*\d+/gi, '')
      .replace(/(\d+\s*s)/gi, '')
      .trim();

    return {
      name,
      sets: setsReps ? +setsReps[1] : 0,
      reps: setsReps ? +setsReps[2] : 0,
      weight: weight ? +weight[1] : undefined,
      rir: rir ? +rir[1] : undefined,
      rest: rest ? +rest[1] : undefined
    };
  }

  validateParsedExercise(p: any): string | null {
    if (!p.name) return 'Falta el nombre';
    if (!p.sets || p.sets < 1) return 'Sets inválidos';
    if (!p.reps || p.reps < 1) return 'Reps inválidas';
    if (p.weight !== undefined && p.weight < 0) return 'Peso inválido';
    if (p.rir !== undefined && p.rir < 0) return 'RIR inválido';
    if (p.rest !== undefined && p.rest < 0) return 'Descanso inválido';
    return null;
  }

  detectMuscleGroup(name: string): string {
  const n = name.toLowerCase();

  const groups = [
    {
      name: 'Hombros',
      keywords: [
        'hombro', 'militar', 'shoulder',
        'elevaciones', 'lateral', 'front raise', 'rear delt'
      ]
    },
    {
      name: 'Pecho',
      keywords: [
        'pecho', 'press banca', 'press inclinado',
        'press plano', 'aperturas', 'fly'
      ]
    },
    {
      name: 'Espalda',
      keywords: [
        'espalda', 'remo', 'jalon', 'pull', 'dominadas'
      ]
    },
    {
      name: 'Piernas',
      keywords: [
        'pierna', 'sentadilla', 'prensa',
        'peso muerto', 'zancadas'
      ]
    },
    {
      name: 'Bíceps',
      keywords: [
        'biceps', 'bíceps', 'curl'
      ]
    },
    {
      name: 'Tríceps',
      keywords: [
        'triceps', 'tríceps', 'fondos', 'extension'
      ]
    }
  ];

  for (const group of groups) {
    if (group.keywords.some(k => n.includes(k))) {
      return group.name;
    }
  }

  return 'General';
}

  addExerciseSmart(di:number, input:string) {
    if (!input.trim()) return;

    const parsed = this.parseExerciseInput(input);
    const error = this.validateParsedExercise(parsed);

    if (error) return this.showToast('error', error);

    const exercise: Exercise = {
      name: parsed.name,
      series: []
    };

    for (let i = 0; i < parsed.sets; i++) {
      exercise.series.push({
        number: i+1,
        repetitions: parsed.reps,
        weight: parsed.weight,
        restTime: parsed.rest,
        rir: parsed.rir
      });
    }

    const day = this.routine.days[di];
    const groupName = this.detectMuscleGroup(parsed.name);

    let group = day.muscleGroups.find(g => g.name === groupName);

    if (!group) {
      group = { name: groupName, exercises: [] };
      day.muscleGroups.push(group);
    }

    group.exercises.push(exercise);

    this.autosave();
    this.showToast('success','Ejercicio añadido 🚀');
  }

  // =====================
  // ✏️ SERIES
  // =====================
  addSeries(di:number, gi:number, ei:number, reps:number, weight?:number, rest?:number, rir?:number) {
    if (!reps) return;

    const ex = this.routine.days[di].muscleGroups[gi].exercises[ei];
    const next = (ex.series.at(-1)?.number ?? 0) + 1;

    ex.series.push({
      number: next,
      repetitions: reps,
      weight,
      restTime: rest,
      rir
    });

    this.autosave();
  }

  removeSeries(di:number, gi:number, ei:number, si:number) {
    const ex = this.routine.days[di].muscleGroups[gi].exercises[ei];
    ex.series.splice(si,1);
    ex.series.forEach((s,i)=>s.number=i+1);
    this.autosave();
  }

  copyLastSeries(di:number, gi:number, ei:number) {
    const ex = this.routine.days[di].muscleGroups[gi].exercises[ei];
    const last = ex.series.at(-1);
    if (!last) return;

    ex.series.push({ ...last, number: last.number+1 });
    this.autosave();
  }

  startEditSeries(s:any) { this.editingSeries = s; }
  saveSeriesEdit() { this.editingSeries = null; this.autosave(); }
  cancelSeriesEdit() { this.editingSeries = null; }

  // =====================
  // 💾 SAVE
  // =====================
  validateRoutine(): string | null {
    if (!this.routine.name.trim()) return 'Ponle nombre';
    if (!this.routine.days.length) return 'Agrega días';
    return null;
  }

  saveRoutine() {
    const err = this.validateRoutine();
    if (err) return this.showToast('error', err);

    this.saving = true;

    this.routineService.createRoutine(this.routine).subscribe({
      next: () => {
        this.saving = false;
        localStorage.removeItem('routine_draft');
        this.showToast('success','Guardado');
        this.router.navigate(['/routines']);
      },
      error: () => {
        this.saving = false;
        this.showToast('error','Error al guardar');
      }
    });
  }

  // =====================
  // ⚙️ TOGGLE
  // =====================
  toggleProgressiveOverload() {
    this.routine.progressiveOverload.enabled =
      !this.routine.progressiveOverload.enabled;

    this.autosave();
  }

  addGroup(di:number, name:string){
  if(!name?.trim()) return;

  this.routine.days[di].muscleGroups.push({
    name: name.trim(),
    exercises: []
  });

  const gi = this.routine.days[di].muscleGroups.length - 1;
  this.openGroup[this.key(di, gi)] = true;

  this.autosave();
}

toggleGroup(di:number, gi:number){
  const k = this.key(di, gi);
  this.openGroup[k] = !this.openGroup[k];
}

removeGroup(di:number, gi:number){
  this.routine.days[di].muscleGroups.splice(gi,1);
  delete this.openGroup[this.key(di,gi)];
  this.autosave();
}
addExercise(di:number, gi:number, name:string, desc?:string, notes?:string){
  if(!name?.trim()) return;

  this.routine.days[di].muscleGroups[gi].exercises.push({
    name: name.trim(),
    description: desc?.trim(),
    notes: notes?.trim(),
    series: []
  });

  this.autosave();
}

removeExercise(di:number, gi:number, ei:number){
  this.routine.days[di].muscleGroups[gi].exercises.splice(ei,1);
  this.autosave();
}
}