import mongoose from 'mongoose';
import Progress from '../models/Progress.js';

class AnalyticsService {

  // ✅ Analítica por rutina (ya existente)
  async getRoutineFullAnalytics(userId, routineId) {
    // ... (tu código actual que ya funciona perfecto)
  }

  // ✅ Analítica general (todas las rutinas)
  async getUserFullAnalytics(userId) {
    const progresses = await Progress.find({ user: userId }).sort({ date: 1 });
    if (!progresses.length) return null;

    const progressHistory = [];
    let totalSessions = 0;
    let totalWeightMoved = 0;
    let totalRepsDone = 0;
    const avgWeightTrend = [];
    const avgRepsTrend = [];
    const dates = [];

    for (const progress of progresses) {
      totalSessions++;
      let sessionWeight = 0;
      let sessionReps = 0;
      let totalExercises = 0;

      for (const day of progress.days) {
        for (const group of day.muscleGroups || []) {
          for (const ex of group.exercises || []) {
            totalExercises++;
            let exWeight = 0;
            let exReps = 0;
            for (const s of ex.series || []) {
              exWeight += s.weight || 0;
              exReps += s.repetitions || 0;
            }
            sessionWeight += exWeight;
            sessionReps += exReps;
          }
        }
      }

      const avgWeight = totalExercises > 0 ? sessionWeight / totalExercises : 0;
      const avgReps = totalExercises > 0 ? sessionReps / totalExercises : 0;

      progressHistory.push({
        date: progress.date,
        totalExercises,
        totalSeries: sessionReps / 10, // estimado
        totalWeight: sessionWeight,
        totalReps: sessionReps,
        avgWeightPerExercise: avgWeight,
        avgRepsPerExercise: avgReps
      });

      totalWeightMoved += sessionWeight;
      totalRepsDone += sessionReps;
      avgWeightTrend.push(avgWeight);
      avgRepsTrend.push(avgReps);
      dates.push(progress.date);
    }

    const summary = {
      totalSessions,
      totalWeightMoved,
      totalRepsDone,
      avgWeightTrend,
      avgRepsTrend,
      dates
    };

    return { progressHistory, summary };
  }
}

export default new AnalyticsService();
