import mongoose from 'mongoose';
import Progress from '../models/Progress.js';

class AnalyticsService {

  // 📊 Obtener analíticas completas de una rutina específica
  async getRoutineFullAnalytics(userId, routineId) {
    // Validar IDs
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');
    if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('ID de rutina inválido.');

    // Buscar todos los progresos del usuario en esa rutina
    const progresses = await Progress.find({ user: userId, routine: routineId }).sort({ date: 1 });
    if (!progresses || progresses.length === 0) {
      return { message: 'No hay progresos registrados para esta rutina.' };
    }

    // Array donde se almacenarán los resultados finales por fecha
    const result = [];

    for (const progress of progresses) {
      let totalExercises = 0;
      let totalSeries = 0;
      let totalWeight = 0;
      let totalReps = 0;
      let totalActivityDuration = 0;

      // Procesar cada día del progreso
      const days = progress.days.map(day => {
        let dayTotalExercises = 0;
        let dayTotalSeries = 0;
        let dayTotalWeight = 0;
        let dayTotalReps = 0;
        let dayTotalActivityDuration = 0;

        // 🏋️ Procesar los grupos musculares
        const muscleGroups = (day.muscleGroups || []).map(group => {
          let groupTotalWeight = 0;
          let groupTotalReps = 0;
          let groupTotalSeries = 0;

          const exercises = (group.exercises || []).map(ex => {
            let exerciseTotalWeight = 0;
            let exerciseTotalReps = 0;

            // Calcular estadísticas por serie
            const series = (ex.series || []).map(s => {
              const weight = s.weight || 0;
              const reps = s.repetitions || 0;
              exerciseTotalWeight += weight;
              exerciseTotalReps += reps;
              return s.toObject ? s.toObject() : s;
            });

            groupTotalWeight += exerciseTotalWeight;
            groupTotalReps += exerciseTotalReps;
            groupTotalSeries += series.length;
            dayTotalExercises += 1;

            return {
              name: ex.name,
              totalWeight: exerciseTotalWeight,
              totalReps: exerciseTotalReps,
              series
            };
          });

          // Sumar al día
          dayTotalWeight += groupTotalWeight;
          dayTotalReps += groupTotalReps;
          dayTotalSeries += groupTotalSeries;

          return {
            name: group.name,
            totalWeight: groupTotalWeight,
            totalReps: groupTotalReps,
            totalSeries: groupTotalSeries,
            exercises
          };
        });

        // 🧘 Procesar actividades (descanso activo)
        const activities = (day.activities || []).map(act => {
          dayTotalActivityDuration += act.duration || 0;
          return act.toObject ? act.toObject() : act;
        });

        // Acumular totales globales
        totalExercises += dayTotalExercises;
        totalSeries += dayTotalSeries;
        totalWeight += dayTotalWeight;
        totalReps += dayTotalReps;
        totalActivityDuration += dayTotalActivityDuration;

        return {
          dayName: day.dayName,
          totalExercises: dayTotalExercises,
          totalSeries: dayTotalSeries,
          totalWeight: dayTotalWeight,
          totalReps: dayTotalReps,
          totalActivityDuration: dayTotalActivityDuration,
          muscleGroups,
          activities
        };
      });

      const avgWeightPerExercise = totalExercises > 0 ? totalWeight / totalExercises : 0;
      const avgRepsPerExercise = totalExercises > 0 ? totalReps / totalExercises : 0;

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

    return result;
  }
}

export default new AnalyticsService();
