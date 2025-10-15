import mongoose from 'mongoose';
import Progress from '../models/Progress.js';
import Routine from '../models/Routine.js';

class ProgressService {

  async createProgress(userId, routineId, data) {
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');
    if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('ID de rutina inválido.');

    const routine = await Routine.findOne({ _id: routineId, user: userId });
    if (!routine) throw new Error('Rutina no encontrada.');

    if (!Array.isArray(data.days) || data.days.length === 0) throw new Error('Debe incluir al menos un día.');

    for (const day of data.days) {
      if (!day.dayName || typeof day.dayName !== 'string' || day.dayName.trim() === '') {
        throw new Error('Cada día debe tener un nombre válido.');
      }

      if (day.exercises) {
        for (const ex of day.exercises) {
          if (!ex.name || typeof ex.name !== 'string' || ex.name.trim() === '') {
            throw new Error(`Ejercicio del día ${day.dayName} debe tener nombre válido.`);
          }
          if (!Number.isInteger(ex.series) || ex.series <= 0) throw new Error(`Series inválidas para ${ex.name}.`);
          if (!Number.isInteger(ex.repetitions) || ex.repetitions <= 0) throw new Error(`Repeticiones inválidas para ${ex.name}.`);
          if (!Array.isArray(ex.weights) || ex.weights.length !== ex.series) {
            throw new Error(`El ejercicio ${ex.name} debe tener un peso para cada serie.`);
          }
        }
      }

      if (day.activities) {
        for (const act of day.activities) {
          if (!act.name || typeof act.name !== 'string' || act.name.trim() === '') {
            throw new Error(`Actividad del día ${day.dayName} debe tener nombre válido.`);
          }
          if (!act.duration || typeof act.duration !== 'number' || act.duration <= 0) {
            throw new Error(`Duración inválida para actividad ${act.name} del día ${day.dayName}.`);
          }
          if (act.intensity && !['baja', 'media'].includes(act.intensity)) {
            throw new Error(`Intensidad inválida para actividad ${act.name} del día ${day.dayName}.`);
          }
        }
      }
    }

    const progress = await Progress.create({ user: userId, routine: routineId, days: data.days });
    return progress;
  }

  async getUserProgress(userId) {
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');
    return Progress.find({ user: userId }).sort({ date: -1 });
  }

  async getProgressById(progressId, userId) {
    if (!mongoose.Types.ObjectId.isValid(progressId)) throw new Error('ID de progreso inválido.');
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');

    const progress = await Progress.findOne({ _id: progressId, user: userId });
    if (!progress) throw new Error('Progreso no encontrado.');
    return progress;
  }

  async updateProgress(progressId, userId, data) {
    const progress = await this.getProgressById(progressId, userId);
    if (data.days) progress.days = data.days;
    await progress.save();
    return progress;
  }

  async deleteProgress(progressId, userId) {
    const deleted = await Progress.findOneAndDelete({ _id: progressId, user: userId });
    if (!deleted) throw new Error('Progreso no encontrado.');
    return true;
  }
}

export default new ProgressService();
