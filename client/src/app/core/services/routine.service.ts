import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RoutineService {
  // ⚙️ URL base del backend
  private URL_API = 'http://localhost:4444/api/routine';

  constructor(private http: HttpClient) {}

  // ✅ Obtener todas las rutinas del usuario logeado
  getUserRoutines(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.get(`${this.URL_API}`, { headers });
  }

  // ✅ Crear nueva rutina
  createRoutine(routineData: any): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.post(`${this.URL_API}`, routineData, { headers });
  }

  // ✅ Actualizar rutina existente
  updateRoutine(id: string, routineData: any): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.put(`${this.URL_API}/${id}`, routineData, { headers });
  }

  // ✅ Eliminar rutina
  deleteRoutine(id: string): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    return this.http.delete(`${this.URL_API}/${id}`, { headers });
  }

  // ✅ Obtener las últimas 3 rutinas (ordenadas por fecha)
  getRecentRoutines(): Observable<any[]> {
    return this.getUserRoutines().pipe(
      map((res: any) => {
        if (!res.success || !res.routines) return [];
        return res.routines
          .sort(
            (a: any, b: any) =>
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          )
          .slice(0, 3);
      })
    );
  }

  // ✅ Resumen rápido de rutinas
  getRoutineSummary(): Observable<any> {
    return this.getUserRoutines().pipe(
      map((res: any) => {
        if (!res.success || !res.routines) {
          return {
            totalRoutines: 0,
            totalExercises: 0,
            totalSessions: 0,
            progression: '+0%'
          };
        }

        const routines = res.routines;
        const totalRoutines = routines.length;

        const totalExercises = routines.reduce((acc: number, routine: any) => {
          return (
            acc +
            routine.days.reduce((dayAcc: number, day: any) => {
              return (
                dayAcc +
                day.muscleGroups.reduce(
                  (mgAcc: number, mg: any) => mgAcc + mg.exercises.length,
                  0
                )
              );
            }, 0)
          );
        }, 0);

        const totalSessions = routines.reduce(
          (acc: number, routine: any) => acc + routine.days.length,
          0
        );

        const progression = '+2.5% / 4 semanas';

        return {
          totalRoutines,
          totalExercises,
          totalSessions,
          progression
        };
      })
    );
  }

  getRoutineById(id: string): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    return this.http.get(`${this.URL_API}/${id}`, { headers });
  }
}
