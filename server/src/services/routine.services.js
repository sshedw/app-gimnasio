import Routine from '../models/Routine.js';

class RoutineService {

    //Metodo para crear nueva rutina
    async createRoutine(userId, data) {
        const routine = await Routine.create({
            user: userId,
            name: data.name,
            days: data.days,
            progressiveOverload: data.progressiveOverload
        });
    }

    //Metodo para obtener todas las rutinas del usuario
    async getUserRoutines(userId) {
        return Routine.find({user: userId});

    }

    //Metodo para obtener una rutina especifica
    async getRoutine(routineId, userId) {
        const routine = await Routine.findOne({_id: routineId, user: userId});
        if(!routine) throw new Error('Rutina no encontrada.')
    }

    //Metodo para actualizar una rutina completa
    async updateRoutine(routineId, userId, data) {
        const updated = await Routine.findOneAndUpdate(
            {_id: routineId, user: userId },
            { ...data, lastUodate: Date.now() },
            { new: true }
        );
        if(!updated) throw new Error('Rutina no encontrada.');
        return updated;
    }

    //Metodo para eliminar rutina 
    async deleteRoutine(routineId, userId) {
        const deleted = await Routine.findOneAndDelete({
            _id: routineId, user: userId
        });
        if(!deleted) throw new Error('Rutina no encontrada.');
        return true;
    }
}

export default new RoutineService();