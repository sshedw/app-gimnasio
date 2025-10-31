import Progress from '../models/Progress.js';
import Routine from '../models/Routine.js';
import mongoose from 'mongoose';

class ProgressService {
  // ✅ Registrar un nuevo progreso de entrenamiento
  async createProgress(userId, { routine, days }) {
    if (!mongoose.Types.ObjectId.isValid(userId))
      throw new Error('ID de usuario inválido.');
    if (!routine || !days) 
      throw new Error('Datos incompletos para registrar progreso.');

    const existingRoutine = await Routine.findById(routine);
    if (!existingRoutine) throw new Error('Rutina no encontrada.');

    const newProgress = new Progress({
      user: userId,
      routine,
      date: new Date(),
      days
    });

    await newProgress.save();
    return newProgress;
  }

  // ✅ Obtener todos los progresos del usuario
  async getUserProgress(userId) {
    if (!mongoose.Types.ObjectId.isValid(userId))
      throw new Error('ID de usuario inválido.');

    const progress = await Progress.find({ user: userId })
      .populate('routine', 'name')
      .sort({ date: -1 });

    return progress;
  }

  // ✅ Obtener progreso de una rutina específica
  async getRoutineProgress(userId, routineId) {
    if (!mongoose.Types.ObjectId.isValid(userId))
      throw new Error('ID de usuario inválido.');
    if (!mongoose.Types.ObjectId.isValid(routineId))
      throw new Error('ID de rutina inválido.');

    const progress = await Progress.find({ user: userId, routine: routineId })
      .sort({ date: -1 });

    return progress;
  }

  // 🧪 Generar progreso de prueba (solo para test o debug)
  async generateMockProgress(userId) {
    const routine = await Routine.findOne({ user: userId }).sort({ updatedAt: -1 });
    if (!routine) throw new Error('No se encontró rutina para el usuario.');

    const mockProgress = new Progress({
      user: userId,
      routine: routine._id,
      date: new Date(),
      days: [
        {
          dayName: 'Lunes',
          muscleGroups: [
            {
              name: 'Pecho',
              exercises: [
                {
                  name: 'Press de banca',
                  series: [
                    { number: 1, repetitions: 10, weight: 70, restTime: 90, rir: 2 },
                    { number: 2, repetitions: 8, weight: 75, restTime: 90, rir: 1 }
                  ]
                },
                {
                  name: 'Aperturas con mancuernas',
                  series: [
                    { number: 1, repetitions: 12, weight: 20, restTime: 60, rir: 3 },
                    { number: 2, repetitions: 10, weight: 22, restTime: 60, rir: 2 }
                  ]
                }
              ]
            }
          ]
        },
        {
          dayName: 'Miércoles',
          muscleGroups: [
            {
              name: 'Espalda',
              exercises: [
                {
                  name: 'Dominadas',
                  series: [
                    { number: 1, repetitions: 8, weight: 0, restTime: 90, rir: 2 },
                    { number: 2, repetitions: 6, weight: 0, restTime: 90, rir: 1 }
                  ]
                },
                {
                  name: 'Remo con barra',
                  series: [
                    { number: 1, repetitions: 10, weight: 60, restTime: 120, rir: 2 },
                    { number: 2, repetitions: 8, weight: 65, restTime: 120, rir: 1 }
                  ]
                }
              ]
            }
          ]
        }
      ]
    });

    await mockProgress.save();
    return mockProgress;
  }
}

export default new ProgressService();
