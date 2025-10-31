import ProgressService from '../services/progress.services.js';

class ProgressController {
  async createProgress(req, res) {
    try {
      if (!req.user || !req.user._id)
        return res.status(401).json({ success: false, message: 'Usuario no autenticado.' });

      const progress = await ProgressService.createProgress(req.user._id, req.body);

      res.status(201).json({
        success: true,
        message: 'Progreso guardado correctamente.',
        progress
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Error al guardar progreso.'
      });
    }
  }

  async getUserProgress(req, res) {
    try {
      const progress = await ProgressService.getUserProgress(req.user._id);
      res.status(200).json({ success: true, progress });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener progreso.'
      });
    }
  }

  async getRoutineProgress(req, res) {
    try {
      const { routineId } = req.params;
      const progress = await ProgressService.getRoutineProgress(req.user._id, routineId);
      res.status(200).json({ success: true, progress });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener progreso de rutina.'
      });
    }
  }

  async generateMock(req, res) {
    try {
      const mock = await ProgressService.generateMockProgress(req.user._id);
      res.status(201).json({
        success: true,
        message: 'Progreso de prueba creado correctamente.',
        progress: mock
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

export default new ProgressController();
