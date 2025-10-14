import mongoose from 'mongoose';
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
            //Valifar nombre del dia
            if(!day.dayName || typeof day.dayName !== 'string' || day.dayname.trim() === '') {
                throw new Error('Cada dia debe tener un nombre válido (por ejemplo: Lunes)');
            }

            //Validar tipo de dia
            const validTypes = ['training', 'rest', 'active_rest'];
            if(!day.type || !validTypes.includes(day.type)) {
                throw new Error('Elige el tipo de dia. Entreno, Descanso completo, Descanso activo.')
            }

            //Caso 1 Dia de descanso
            if(day.type === 'rest') {
                if(day.muscleGroups || (Array.isArray(day.exercises) && day.exercises.lenght > 0)) {
                 throw new Error(`El dia ${day.dayNmae} está marcado como dia de descanso completo.`);   
                }
            }

            //Caso 2 Dia de descanso activo
            if (day.type === 'active_rest') {
            if (!Array.isArray(day.activities) || day.activities.length === 0) {
                throw new Error(`El día ${day.dayName} es descanso activo y debe incluir al menos una actividad.`);
            }
            for (const act of day.activities) {
                if (!act.name || typeof act.name !== 'string' || act.name.trim() === '') {
                    throw new Error(`Cada actividad del día ${day.dayName} debe tener un nombre válido.`);
                }
                if (!act.duration || typeof act.duration !== 'number' || act.duration <= 0) {
                    throw new Error(`Cada actividad del día ${day.dayName} debe tener una duración válida en minutos.`);
                }
            }
        }

            //Caso 3 Dia de entrenamiento
            if(day.type === 'training') {
                if(!day.muscleGroup || typeof day.muscleGroup !=='string' || day.muscleGroup.trim() === ''){
                throw new Error(`El día ${day.dayName} debe incluir un grupo muscular si es de entrenamiento.`);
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
                
                
                if (!Array.isArray(ex.weights) || ex.weights.length !== ex.series) {
                    throw new Error(`El ejercicio ${ex.name} debe tener un peso para cada serie (series = ${ex.series}, weights.length = ${ex.weights.length}).`);
                }
            }
        } 
            

        }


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



    //Metodo para obtener todas las rutinas del usuario
    async getUserRoutines(userId) {
        if(!mongoose.Types.ObjectId.isInvalid(userId)){
            throw new Error('ID de usuario invalido.');   
        }
        const routines = Routine.find({user: userId});
        if(!routines || routines.lenght === 0) {
            return [];
        }
        return routines;
    }

    //Metodo para obtener una rutina especifica
    async getRoutine(routineId, userId) {
        if(!mongoose.Types.ObjectId.isValid(routineId)){
            throw new Error('Id de rutina inexistente.')
        }

        if(!mongoose.Types.ObjectId.isValid(userId)) {
            throw new Error('ID de usuario inexistente.')
        }

        const routine = await Routine.findOne({_id: routineId, user: userId});
        if(!routine) {  
            throw new Error('Rutina no encontrada.')
        }
        return routine;
    }

    //Metodo para actualizar una rutina completa
    async updateRoutine(routineId, userId, data) {
            const mongoose = require('mongoose');

            // 1️⃣ Validar IDs
            if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('ID de rutina inválido.');
            if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');

            // 2️⃣ Buscar rutina existente
            const routine = await Routine.findOne({ _id: routineId, user: userId });
            if (!routine) throw new Error('Rutina no encontrada.');

            // 3️⃣ Validar nombre si se actualiza
            if (data.name && (typeof data.name !== 'string' || data.name.trim() === '')) {
                throw new Error('El nombre de la rutina debe ser un texto válido.');
            }

            // 4️⃣ Validar y merge de días si se envían
            if (data.days) {
                if (!Array.isArray(data.days) || data.days.length === 0) {
                    throw new Error('La rutina debe incluir al menos un día.');
                }

                // Crear un mapa de días por dayName para merge
                const dayMap = {};
                routine.days.forEach(day => { dayMap[day.dayName] = day; });

                const mergedDays = [];

                for (const day of data.days) {
                    if (!day.dayName || typeof day.dayName !== 'string' || day.dayName.trim() === '') {
                        throw new Error('Cada día debe tener un nombre válido (por ejemplo: Lunes).');
                    }

                    // Validar tipo
                    const validTypes = ['training', 'rest', 'active_rest'];
                    if (!day.type || !validTypes.includes(day.type)) {
                        throw new Error(`El día ${day.dayName} debe tener un tipo válido: 'training', 'rest' o 'active_rest'.`);
                    }

                    // Validar contenido según tipo
                    if (day.type === 'rest') {
                        if (day.muscleGroups || (Array.isArray(day.exercises) && day.exercises.length > 0)) {
                            throw new Error(`El día ${day.dayName} está marcado como descanso completo y no debe tener ejercicios ni grupos musculares.`);
                        }
                    }

                    if (day.type === 'active_rest') {
                        if (!Array.isArray(day.activities) || day.activities.length === 0) {
                            throw new Error(`El día ${day.dayName} es descanso activo y debe incluir al menos una actividad.`);
                        }
                        for (const act of day.activities) {
                            if (!act.name || typeof act.name !== 'string' || act.name.trim() === '') {
                                throw new Error(`Cada actividad del día ${day.dayName} debe tener un nombre válido.`);
                            }
                            if (!act.duration || typeof act.duration !== 'number' || act.duration <= 0) {
                                throw new Error(`Cada actividad del día ${day.dayName} debe tener una duración válida en minutos.`);
                            }
                        }
                    }

                    if (day.type === 'training') {
                        if (!day.muscleGroups || typeof day.muscleGroups !== 'string' || day.muscleGroups.trim() === '') {
                            throw new Error(`El día ${day.dayName} debe incluir un grupo muscular.`);
                        }

                        if (!Array.isArray(day.exercises) || day.exercises.length === 0) {
                            throw new Error(`El día ${day.dayName} debe incluir al menos un ejercicio.`);
                        }

                        for (const ex of day.exercises) {
                            if (!ex.name || typeof ex.name !== 'string' || ex.name.trim() === '') {
                                throw new Error(`Cada ejercicio del día ${day.dayName} debe tener un nombre válido.`);
                            }
                            if (!Number.isInteger(ex.series) || ex.series <= 0) {
                                throw new Error(`El ejercicio ${ex.name} debe tener una cantidad de series mayor a 0.`);
                            }
                            if (!Number.isInteger(ex.repetitions) || ex.repetitions <= 0) {
                                throw new Error(`El ejercicio ${ex.name} debe tener una cantidad de repeticiones mayor a 0.`);
                            }
                            if (!Array.isArray(ex.weights) || ex.weights.length !== ex.series) {
                                throw new Error(`El ejercicio ${ex.name} debe tener un peso para cada serie (series = ${ex.series}, weights.length = ${ex.weights.length}).`);
                            }
                        }
                    }

                    // Reemplaza o agrega el día
                    dayMap[day.dayName] = day;
                }

                // Construir el array final de días
                routine.days = Object.values(dayMap);
            }

            // 5️⃣ Actualizar nombre y sobrecarga progresiva si se envían
            if (data.name) routine.name = data.name.trim();
            if (data.progressiveOverload) routine.progressiveOverload = data.progressiveOverload;

            // 6️⃣ Actualizar última fecha
            routine.lastUpdate = Date.now();

            // 7️⃣ Guardar cambios
            await routine.save();

            return routine;
    }


    //Metodo para eliminar rutina 
    async deleteRoutine(routineId, userId) {
        if (!mongoose.Types.ObjectId.isValid(routineId)) throw new Error('ID de rutina inválido.');
        if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error('ID de usuario inválido.');

        const deleted = await Routine.findOneAndDelete({
            _id: routineId, user: userId
        });
        
        if(!deleted) throw new Error('Rutina no encontrada.');
        return true;
    }
}

export default new RoutineService();