import mongoose from 'mongoose';
import Progress from '../models/Progress.js';
import Routine from '../models/Routine.js';

class ProgressService {

  // 📘 Crear un nuevo registro de progreso
  async createProgress(userId, routineId, data) {
    // Validar IDs
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');
    if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('ID de rutina inválido.');

    // Validar que la rutina exista
    const routine = await Routine.findOne({ _id: routineId, user: userId });
    if (!routine) throw new Error('Rutina no encontrada.');

    // Validar estructura general
    if (!Array.isArray(data.days) || data.days.length === 0)
      throw new Error('El progreso debe incluir al menos un día.');

    // Validar cada día
    for (const day of data.days) {
      if (!day.dayName || typeof day.dayName !== 'string' || day.dayName.trim() === '') {
        throw new Error('Cada día debe tener un nombre válido.');
      }

      // Validar grupos musculares (solo si existen)
      if (day.muscleGroups && day.muscleGroups.length > 0) {
        for (const group of day.muscleGroups) {
          if (!group.name || typeof group.name !== 'string' || group.name.trim() === '') {
            throw new Error(`Cada grupo muscular en el día ${day.dayName} debe tener un nombre válido.`);
          }

          // Validar ejercicios dentro del grupo
          if (!Array.isArray(group.exercises) || group.exercises.length === 0) {
            throw new Error(`El grupo muscular "${group.name}" en el día ${day.dayName} debe incluir ejercicios.`);
          }

          for (const ex of group.exercises) {
            if (!ex.name || typeof ex.name !== 'string' || ex.name.trim() === '') {
              throw new Error(`Cada ejercicio en el grupo "${group.name}" debe tener un nombre válido.`);
            }

            // Validar series
            if (!Array.isArray(ex.series) || ex.series.length === 0) {
              throw new Error(`El ejercicio "${ex.name}" en "${group.name}" debe incluir al menos una serie.`);
            }

            for (const s of ex.series) {
              if (!Number.isInteger(s.number) || s.number <= 0) {
                throw new Error(`Cada serie del ejercicio "${ex.name}" debe tener un número válido.`);
              }
              if (!Number.isInteger(s.repetitions) || s.repetitions <= 0) {
                throw new Error(`Cada serie del ejercicio "${ex.name}" debe tener repeticiones válidas.`);
              }
              if (s.weight !== undefined && typeof s.weight !== 'number') {
                throw new Error(`El peso en el ejercicio "${ex.name}" debe ser un número.`);
              }
              if (s.restTime && typeof s.restTime !== 'number') {
                throw new Error(`El tiempo de descanso en "${ex.name}" debe ser un número.`);
              }
              if (s.rir && typeof s.rir !== 'number') {
                throw new Error(`El campo RIR en "${ex.name}" debe ser un número.`);
              }
            }
          }
        }
      }

      // Validar actividades (descanso activo)
      if (day.activities && day.activities.length > 0) {
        for (const act of day.activities) {
          if (!act.name || typeof act.name !== 'string' || act.name.trim() === '') {
            throw new Error(`Cada actividad en el día ${day.dayName} debe tener un nombre válido.`);
          }
          if (!act.duration || typeof act.duration !== 'number' || act.duration <= 0) {
            throw new Error(`Duración inválida en la actividad "${act.name}" del día ${day.dayName}.`);
          }
          if (act.intensity && !['low', 'medium', 'high'].includes(act.intensity)) {
            throw new Error(`Intensidad inválida en la actividad "${act.name}" del día ${day.dayName}.`);
          }
        }
      }
    }

    // Crear registro de progreso
    const progress = await Progress.create({
      user: userId,
      routine: routineId,
      days: data.days
    });

    return progress;
  }

  // 📗 Obtener todo el progreso de un usuario
  async getUserProgress(userId) {
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');
    return Progress.find({ user: userId }).sort({ date: -1 });
  }

  // 📙 Obtener un progreso específico
  async getProgressById(progressId, userId) {
    if (!mongoose.Types.ObjectId.isValid(progressId)) throw new Error('ID de progreso inválido.');
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');

    const progress = await Progress.findOne({ _id: progressId, user: userId });
    if (!progress) throw new Error('Progreso no encontrado.');
    return progress;
  }

  // 📘 Actualizar un progreso existente
  async updateProgress(progressId, userId, data) {
    const progress = await this.getProgressById(progressId, userId);

    // Validar estructura de días antes de actualizar
    if (data.days && (!Array.isArray(data.days) || data.days.length === 0)) {
      throw new Error('El progreso debe incluir al menos un día válido.');
    }

    if (data.days) progress.days = data.days;
    await progress.save();
    return progress;
  }

  // 📕 Eliminar un registro de progreso
  async deleteProgress(progressId, userId) {
    const deleted = await Progress.findOneAndDelete({ _id: progressId, user: userId });
    if (!deleted) throw new Error('Progreso no encontrado.');
    return true;
  }
}

export default new ProgressService();
