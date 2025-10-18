import RoutineService from '../services/routine.services.js';

class RoutineController {

  // 📘 Crear una nueva rutina
  async create(req, res) {
    try {
      // Verificar si existe usuario autenticado
      if (!req.user || !req.user._id) {
        return res.status(401).json({ message: 'Usuario no autenticado.' });
      }

      // Crear la rutina
      const routine = await RoutineService.createRoutine(req.user._id, req.body);

      return res.status(201).json({
        success: true,
        message: 'Rutina creada correctamente.',
        routine
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al crear la rutina.'
      });
    }
  }

  // 📗 Obtener todas las rutinas del usuario
  async getAll(req, res) {
    try {
      if (!req.user || !req.user._id) {
        return res.status(401).json({ message: 'Usuario no autenticado.' });
      }

      const routines = await RoutineService.getUserRoutines(req.user._id);

      return res.status(200).json({
        success: true,
        count: routines.length,
        routines
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener las rutinas.'
      });
    }
  }

  // 📙 Obtener una rutina específica
  async getOne(req, res) {
    try {
      if (!req.user || !req.user._id) {
        return res.status(401).json({ message: 'Usuario no autenticado.' });
      }

      const { id } = req.params;
      const routine = await RoutineService.getRoutineById(id, req.user._id);

      if (!routine) {
        return res.status(404).json({
          success: false,
          message: 'Rutina no encontrada.'
        });
      }

      return res.status(200).json({
        success: true,
        routine
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener la rutina.'
      });
    }
  }

  // 📘 Actualizar una rutina específica
  async update(req, res) {
    try {
      if (!req.user || !req.user._id) {
        return res.status(401).json({ message: 'Usuario no autenticado.' });
      }

      const { id } = req.params;
      const updatedRoutine = await RoutineService.updateRoutine(id, req.user._id, req.body);

      return res.status(200).json({
        success: true,
        message: 'Rutina actualizada correctamente.',
        routine: updatedRoutine
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al actualizar la rutina.'
      });
    }
  }

  // 📕 Eliminar una rutina específica
  async delete(req, res) {
    try {
      if (!req.user || !req.user._id) {
        return res.status(401).json({ message: 'Usuario no autenticado.' });
      }

      const { id } = req.params;
      const deleted = await RoutineService.deleteRoutine(id, req.user._id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Rutina no encontrada.'
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Rutina eliminada correctamente.'
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al eliminar la rutina.'
      });
    }
  }
}

export default new RoutineController();
