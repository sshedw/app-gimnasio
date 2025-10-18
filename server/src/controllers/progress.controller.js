import ProgressService from '../services/progress.services.js';

class ProgressController {

  // 📘 Registrar un nuevo progreso
  async createProgress(req, res) {
    try {
      // Verificar usuario autenticado
      if (!req.user || !req.user._id) {
        return res.status(401).json({ success: false, message: 'Usuario no autenticado.' });
      }

      // Validar que se envíe el ID de la rutina
      if (!req.body.routineId) {
        return res.status(400).json({ success: false, message: 'El ID de la rutina es obligatorio.' });
      }

      // Crear progreso
      const progress = await ProgressService.createProgress(req.user._id, req.body.routineId, req.body);

      return res.status(201).json({
        success: true,
        message: 'Progreso registrado correctamente.',
        progress
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al registrar el progreso.'
      });
    }
  }

  // 📗 Obtener todo el progreso del usuario
  async getUserProgress(req, res) {
    try {
      if (!req.user || !req.user._id) {
        return res.status(401).json({ success: false, message: 'Usuario no autenticado.' });
      }

      const progresses = await ProgressService.getUserProgress(req.user._id);

      return res.status(200).json({
        success: true,
        count: progresses.length,
        progresses
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener los registros de progreso.'
      });
    }
  }

  // 📙 Obtener un progreso específico
  async getProgressById(req, res) {
    try {
      if (!req.user || !req.user._id) {
        return res.status(401).json({ success: false, message: 'Usuario no autenticado.' });
      }

      const progress = await ProgressService.getProgressById(req.params.id, req.user._id);

      if (!progress) {
        return res.status(404).json({
          success: false,
          message: 'Progreso no encontrado.'
        });
      }

      return res.status(200).json({
        success: true,
        progress
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener el progreso.'
      });
    }
  }

  // 📘 Actualizar un progreso existente
  async updateProgress(req, res) {
    try {
      if (!req.user || !req.user._id) {
        return res.status(401).json({ success: false, message: 'Usuario no autenticado.' });
      }

      const updated = await ProgressService.updateProgress(req.params.id, req.user._id, req.body);

      return res.status(200).json({
        success: true,
        message: 'Progreso actualizado correctamente.',
        progress: updated
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al actualizar el progreso.'
      });
    }
  }

  // 📕 Eliminar un progreso
  async deleteProgress(req, res) {
    try {
      if (!req.user || !req.user._id) {
        return res.status(401).json({ success: false, message: 'Usuario no autenticado.' });
      }

      const deleted = await ProgressService.deleteProgress(req.params.id, req.user._id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Progreso no encontrado.'
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Progreso eliminado correctamente.'
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al eliminar el progreso.'
      });
    }
  }
}

export default new ProgressController();
