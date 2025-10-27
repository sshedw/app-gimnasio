import mongoose from 'mongoose';
import Progress from '../models/Progress.js';

class AnalyticsService {
  /**
   * 📊 Obtener estadísticas completas de una rutina específica para un usuario
   * Devuelve datos listos para análisis de progreso, gráficos, promedios y cargas totales.
   */
  async getRoutineFullAnalytics(userId, routineId) {
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');
    if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('ID de rutina inválido.');

    // Buscar todos los progresos del usuario en esa rutina (ordenados por fecha ascendente)
    const progresses = await Progress.find({ user: userId, routine: routineId }).sort({ date: 1 });
    if (!progresses.length) return { message: 'No hay progresos registrados para esta rutina.' };

    const result = [];

    for (const progress of progresses) {
      let totalExercises = 0;
      let totalSeries = 0;
      let totalWeight = 0;
      let totalReps = 0;
      let totalActivityDuration = 0;

      const days = (progress.days || []).map(day => {
        let dayTotalExercises = 0;
        let dayTotalSeries = 0;
        let dayTotalWeight = 0;
        let dayTotalReps = 0;
        let dayTotalActivityDuration = 0;

        // 🏋️ Procesar grupos musculares
        const muscleGroups = (day.muscleGroups || []).map(group => {
          let groupWeight = 0;
          let groupReps = 0;
          let groupSeries = 0;

          const exercises = (group.exercises || []).map(ex => {
            let exerciseWeight = 0;
            let exerciseReps = 0;

            const series = (ex.series || []).map((s, idx) => {
              const weight = s.weight || 0;
              const reps = s.repetitions || 0;
              exerciseWeight += weight * reps; // Peso total movido (mejor métrica)
              exerciseReps += reps;

              return {
                number: s.number ?? idx + 1,
                repetitions: reps,
                weight,
                restTime: s.restTime || 0,
                rir: s.rir || null
              };
            });

            groupWeight += exerciseWeight;
            groupReps += exerciseReps;
            groupSeries += series.length;
            dayTotalExercises++;

            return {
              name: ex.name,
              totalWeight: exerciseWeight,
              totalReps: exerciseReps,
              series
            };
          });

          // Sumar totales del grupo al día
          dayTotalWeight += groupWeight;
          dayTotalReps += groupReps;
          dayTotalSeries += groupSeries;

          return {
            name: group.name,
            totalWeight: groupWeight,
            totalReps: groupReps,
            totalSeries: groupSeries,
            exercises
          };
        });

        // 🧘 Procesar actividades (descanso activo)
        const activities = (day.activities || []).map(a => {
          const duration = a.duration || 0;
          dayTotalActivityDuration += duration;
          return {
            name: a.name,
            duration,
            intensity: a.intensity || 'medium'
          };
        });

        // 📈 Acumular totales globales
        totalExercises += dayTotalExercises;
        totalSeries += dayTotalSeries;
        totalWeight += dayTotalWeight;
        totalReps += dayTotalReps;
        totalActivityDuration += dayTotalActivityDuration;

        return {
          dayName: day.dayName,
          type: day.type,
          totalExercises: dayTotalExercises,
          totalSeries: dayTotalSeries,
          totalWeight: dayTotalWeight,
          totalReps: dayTotalReps,
          totalActivityDuration: dayTotalActivityDuration,
          muscleGroups,
          activities
        };
      });

      const avgWeightPerExercise = totalExercises > 0 ? +(totalWeight / totalExercises).toFixed(2) : 0;
      const avgRepsPerExercise = totalExercises > 0 ? +(totalReps / totalExercises).toFixed(2) : 0;

      result.push({
        date: progress.date,
        totalExercises,
        totalSeries,
        totalWeight,
        totalReps,
        totalActivityDuration,
        avgWeightPerExercise,
        avgRepsPerExercise,
        days
      });
    }

    // 📉 Resumen global adicional (último punto del gráfico, por ejemplo)
    const summary = {
      totalSessions: result.length,
      totalWeightMoved: result.reduce((a, b) => a + b.totalWeight, 0),
      totalRepsDone: result.reduce((a, b) => a + b.totalReps, 0),
      avgWeightTrend: result.map(r => r.avgWeightPerExercise),
      avgRepsTrend: result.map(r => r.avgRepsPerExercise),
      dates: result.map(r => r.date)
    };

    return { progressHistory: result, summary };
  }
}

export default new AnalyticsService();
