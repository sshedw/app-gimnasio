import Routine from '../models/Routine.js';

class RoutineService {

    //Metodo para crear nueva rutina
    async createRoutine(userId, data) {
        //Validar el nombre de la rutina
        if(!data.name || typeof data.name !=='string' || data.name.trim() == '') {
            throw new Error('El nombre de la rutina es obligatorio y debe ser un texto válido.');
        } 

        //Validar que al menos la rutina debe tener un dia
        if(!Array.isArray(data.days) || data.days.lenght === 0) {
            throw new Error('La rutina debe incluir al menos un dia.')
        }

        //Validar la estrutura de cada dia
        for(const day of data.days) {
            if(!day.dayName || typeof day.dayName !== 'string' || day.dayname.trim() === '') {
                throw new Error('Cada dia debe tener un nombre válido (por ejemplo: Lunes)');
            }
            //Caso 1 Dia de descanso
            if(day.rest === true) {
                if(day.muscleGroup || (Array.isArray(day.exercises) && day.exercises.lenght > 0)) {
                 throw new Error(`El dia ${day.dayNmae} está marcado como dia de descanso`);   
                }
            }

            //Caso 2 Dia de entrenamiento
            if(!day.muscleGroup || typeof day.muscleGroup !=='string' || day.muscleGroup.trim() === ''){
                throw new Error(`El día ${day.dayName} debe incluir un grupo muscular si no es de descanso.`);
            }

            //Validacion para tener al menos un ejercicio los dias de entreno
            if(!Array.isArray(day.exercises) || day.exercises.lenght === 0) {
                throw new Error(`El día ${day.dayName} debe incluir al menos un ejercicio.`)
            }

            //Validacion de cada ejercicio y su estructura
            for(const ex of day.exercises) {
                if(!ex.name || typeof ex.name !== 'string'|| ex.trim() === '') {
                    throw new Error(`Cada ejercicio debe tener un nombre válido.`)
                }

                if(!Number.isInteger(ex.series) || ex.series <= 0) {
                    throw new Error(`El ejercicio ${ex.name} debe tener una cantidad de series mayor a 0.`);
                }

                if(!Number.isInteger(ex.repetitions) || ex.repetitions <= 0) {
                    throw new Error(`El ejercicio ${ex.name} debe tener una cantidad de repeticiones mayor a 0.`);
                }
                
                if(ex.weights && !Array.isArray(ex.weights)) {
                    throw new Error(`El campo de pesos debe ser obligatorio.`)
                }
            }

        } 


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