import Progress from '../models/Progress.js';

class ProgressController {
  async createProgress(req, res) {
    try {
      if (!req.user || !req.user._id)
        return res.status(401).json({ success: false, message: 'Usuario no autenticado.' });

      const newProgress = new Progress({
        user: req.user._id,
        routine: req.body.routine,
        date: new Date(),
        days: req.body.days
      });

      await newProgress.save();

      res.status(201).json({
        success: true,
        message: 'Progreso guardado correctamente.',
        progress: newProgress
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
      const progress = await Progress.find({ user: req.user._id })
        .populate('routine', 'name')
        .sort({ date: -1 });

      res.status(200).json({ success: true, progress });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener progreso.'
      });
    }
  }
}

export default new ProgressController();
