import RoutineService from '../services/routine.services.js';

class RoutineController {

    //Metodo para crear la rutina
    async create(req, res) {
        try {
            const routine = await RoutineService.createRoutine(req.user._id, req.body);
            res.status(200).json({
                message: 'Rutina creada correctamente.',
                routine
            })
        } catch (error) {
            res.status(400).json({
                message: error.message
            })
        }
    }

    //Metodo para obtener todas las rutinas
    async getAll(req, res) {
        try {
            const routines = await RoutineService.getUserRoutines(req.user._id);
            res.status(200).json({
                message: error.message
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            })
        }
    }

    //Metodo para obtener una rutina especifica
    async getOne(req, res) {
        try{
            const routine = await RoutineService.getRoutineById(req.params.id, req.user._id);
            res.status(200).json(routine);
        } catch (error) {
            res.status(400).json({
                message: error.message
            })
        }
    }

    //Metodo para actualizar una rutina especifica
    async update(req, res) {
        try{
            const updated = await RoutineService.updateRoutine(req.params.id, req.user._id, req.body);
            res.status(200).json({
                message: 'Rutina actualizada correctamente.',
                routine: updated
            });
        } catch (error) {
            res.status(400).json({
                message: error.message
            })
        }
    }

    //Metodo para eliminar una rutina especefica
    async delete( req, res) {
        try {
            await RoutineService.deleteRoutine(req.params.id, req.user._id);
            res.status(200).json({
                message: 'Rutina eliminada correctamente.'
            })
        } catch (error) {
            res.status(400).json({
                message: error.message
            })
        }
    }
}

export default new RoutineController();