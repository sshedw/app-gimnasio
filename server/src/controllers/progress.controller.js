import ProgressService from '../services/progress.services.js';

class ProgressController {

  async createProgress(req, res) {
    try {
      const progress = await ProgressService.createProgress(req.user._id, req.body.routineId, req.body);
      res.status(201).json({ message: 'Progreso registrado correctamente.', progress });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async getUserProgress(req, res) {
    try {
      const progresses = await ProgressService.getUserProgress(req.user._id);
      res.status(200).json(progresses);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async getProgressById(req, res) {
    try {
      const progress = await ProgressService.getProgressById(req.params.id, req.user._id);
      res.status(200).json(progress);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async updateProgress(req, res) {
    try {
      const progress = await ProgressService.updateProgress(req.params.id, req.user._id, req.body);
      res.status(200).json({ message: 'Progreso actualizado correctamente.', progress });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async deleteProgress(req, res) {
    try {
      await ProgressService.deleteProgress(req.params.id, req.user._id);
      res.status(200).json({ message: 'Progreso eliminado correctamente.' });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

}

export default new ProgressController();
