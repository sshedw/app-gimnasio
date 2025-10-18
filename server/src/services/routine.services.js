import mongoose from 'mongoose';
import Routine from '../models/Routine.js';

class RoutineService {

  // 📘 Método para crear una nueva rutina
  async createRoutine(userId, data) {
    // Validar nombre de la rutina
    if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
      throw new Error('El nombre de la rutina es obligatorio y debe ser un texto válido.');
    }

    // Validar que la rutina tenga al menos un día
    if (!Array.isArray(data.days) || data.days.length === 0) {
      throw new Error('La rutina debe incluir al menos un día.');
    }

    // Validar cada día
    for (const day of data.days) {
      if (!day.dayName || typeof day.dayName !== 'string' || day.dayName.trim() === '') {
        throw new Error('Cada día debe tener un nombre válido (por ejemplo: Lunes).');
      }

      const validTypes = ['training', 'rest', 'active_rest'];
      if (!day.type || !validTypes.includes(day.type)) {
        throw new Error(`El tipo de día debe ser uno de los siguientes: ${validTypes.join(', ')}.`);
      }

      // Caso: día de descanso completo
      if (day.type === 'rest') {
        if (day.muscleGroups?.length > 0 || day.activities?.length > 0) {
          throw new Error(`El día ${day.dayName} es de descanso completo y no debe incluir grupos musculares ni actividades.`);
        }
      }

      // Caso: día de descanso activo
      if (day.type === 'active_rest') {
        if (!Array.isArray(day.activities) || day.activities.length === 0) {
          throw new Error(`El día ${day.dayName} es de descanso activo y debe incluir al menos una actividad.`);
        }

        for (const act of day.activities) {
          if (!act.name || typeof act.name !== 'string' || act.name.trim() === '') {
            throw new Error(`Cada actividad en el día ${day.dayName} debe tener un nombre válido.`);
          }
          if (!act.duration || typeof act.duration !== 'number' || act.duration <= 0) {
            throw new Error(`Cada actividad en el día ${day.dayName} debe tener una duración válida en minutos.`);
          }
        }
      }

      // Caso: día de entrenamiento
      if (day.type === 'training') {
        if (!Array.isArray(day.muscleGroups) || day.muscleGroups.length === 0) {
          throw new Error(`El día ${day.dayName} debe incluir al menos un grupo muscular.`);
        }

        for (const group of day.muscleGroups) {
          if (!group.name || typeof group.name !== 'string' || group.name.trim() === '') {
            throw new Error(`Cada grupo muscular en el día ${day.dayName} debe tener un nombre válido.`);
          }

          if (!Array.isArray(group.exercises) || group.exercises.length === 0) {
            throw new Error(`El grupo muscular "${group.name}" en el día ${day.dayName} debe incluir al menos un ejercicio.`);
          }

          for (const ex of group.exercises) {
            if (!ex.name || typeof ex.name !== 'string' || ex.name.trim() === '') {
              throw new Error(`Cada ejercicio en el grupo "${group.name}" debe tener un nombre válido.`);
            }

            if (!Array.isArray(ex.series) || ex.series.length === 0) {
              throw new Error(`El ejercicio "${ex.name}" en "${group.name}" debe tener al menos una serie registrada.`);
            }

            for (const s of ex.series) {
              if (!Number.isInteger(s.number) || s.number <= 0) {
                throw new Error(`Cada serie del ejercicio "${ex.name}" debe tener un número de serie válido.`);
              }
              if (!Number.isInteger(s.repetitions) || s.repetitions <= 0) {
                throw new Error(`Cada serie del ejercicio "${ex.name}" debe tener un número de repeticiones válido.`);
              }
              if (s.weight !== undefined && typeof s.weight !== 'number') {
                throw new Error(`El peso en la serie del ejercicio "${ex.name}" debe ser un número válido.`);
              }
            }
          }
        }
      }
    }

    // Crear la rutina en la base de datos
    const routine = await Routine.create({
      user: userId,
      name: data.name.trim(),
      days: data.days,
      progressiveOverload: data.progressiveOverload || {
        enabled: true,
        increaseEveryWeeks: 4,
        percentageIncrease: 2.5
      }
    });

    return routine;
  }

  // 📗 Obtener todas las rutinas de un usuario
  async getUserRoutines(userId) {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      throw new Error('El ID de usuario no es válido.');
    }

    const routines = await Routine.find({ user: userId });
    return routines.length ? routines : [];
  }

  // 📙 Obtener una rutina específica
  async getRoutineById(routineId, userId) {
    if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('El ID de rutina no es válido.');
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('El ID de usuario no es válido.');

    const routine = await Routine.findOne({ _id: routineId, user: userId });
    if (!routine) throw new Error('Rutina no encontrada.');

    return routine;
  }

  // 📘 Actualizar una rutina completa
  async updateRoutine(routineId, userId, data) {
    if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('El ID de rutina no es válido.');
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('El ID de usuario no es válido.');

    const routine = await Routine.findOne({ _id: routineId, user: userId });
    if (!routine) throw new Error('Rutina no encontrada.');

    // Validar nombre si se actualiza
    if (data.name && (typeof data.name !== 'string' || data.name.trim() === '')) {
      throw new Error('El nombre de la rutina debe ser un texto válido.');
    }

    // Validar días si se envían
    if (data.days) {
      if (!Array.isArray(data.days) || data.days.length === 0) {
        throw new Error('La rutina debe incluir al menos un día.');
      }

      for (const day of data.days) {
        if (!day.dayName || typeof day.dayName !== 'string' || day.dayName.trim() === '') {
          throw new Error('Cada día debe tener un nombre válido.');
        }

        const validTypes = ['training', 'rest', 'active_rest'];
        if (!day.type || !validTypes.includes(day.type)) {
          throw new Error(`El tipo de día ${day.dayName} no es válido.`);
        }

        if (day.type === 'training' && (!Array.isArray(day.muscleGroups) || day.muscleGroups.length === 0)) {
          throw new Error(`El día ${day.dayName} debe incluir grupos musculares.`);
        }
      }

      routine.days = data.days;
    }

    // Actualizar nombre y sobrecarga progresiva
    if (data.name) routine.name = data.name.trim();
    if (data.progressiveOverload) routine.progressiveOverload = data.progressiveOverload;

    routine.lastUpdate = Date.now();
    await routine.save();
    return routine;
  }

  // 📕 Eliminar una rutina
  async deleteRoutine(routineId, userId) {
    if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('El ID de rutina no es válido.');
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('El ID de usuario no es válido.');

    const deleted = await Routine.findOneAndDelete({ _id: routineId, user: userId });
    if (!deleted) throw new Error('Rutina no encontrada.');

    return true;
  }
}

export default new RoutineService();
