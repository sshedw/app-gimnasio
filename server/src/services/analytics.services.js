import Progress from '../models/Progress.js';
import mongoose from 'mongoose';

class AnalyticsService {

  async getRoutineFullAnalytics(userId, routineId) {
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');
    if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('ID de rutina inválido.');

    const progresses = await Progress.find({ user: userId, routine: routineId }).sort({ date: 1 });

    if (!progresses || progresses.length === 0) return { message: 'No hay progresos para esta rutina.' };

    const result = [];

    progresses.forEach(progress => {
      let totalExercises = 0;
      let totalWeight = 0;
      let totalReps = 0;
      let totalActivityDuration = 0;

      const days = progress.days.map(day => {
        let dayTotalExercises = 0;
        let dayTotalWeight = 0;
        let dayTotalReps = 0;
        let dayTotalActivityDuration = 0;

        const exercises = day.exercises.map(ex => {
          const exTotalWeight = ex.weights.reduce((a, b) => a + b, 0);
          dayTotalWeight += exTotalWeight;
          dayTotalReps += ex.series * ex.repetitions;
          dayTotalExercises += 1;
          return { ...ex.toObject(), totalWeight: exTotalWeight };
        });

        const activities = day.activities.map(act => {
          dayTotalActivityDuration += act.duration;
          return act;
        });

        totalExercises += dayTotalExercises;
        totalWeight += dayTotalWeight;
        totalReps += dayTotalReps;
        totalActivityDuration += dayTotalActivityDuration;

        return {
          dayName: day.dayName,
          totalExercises: dayTotalExercises,
          totalWeight: dayTotalWeight,
          totalReps: dayTotalReps,
          totalActivityDuration: dayTotalActivityDuration,
          exercises,
          activities
        };
      });

      const averageWeightPerExercise = totalExercises > 0 ? totalWeight / totalExercises : 0;

      result.push({
        date: progress.date,
        totalExercises,
        totalWeight,
        totalReps,
        totalActivityDuration,
        averageWeightPerExercise,
        days
      });
    });

    return result;
  }
}

export default new AnalyticsService();
