import AnalyticsService from '../services/analytics.services.js';
import Progress from '../models/Progress.js';
import mongoose from 'mongoose';

class AnalyticsController {

  // 📊 Analítica general (todas las rutinas del usuario)
  async getUserFullAnalytics(req, res) {
    try {
      const userId = req.user._id;

      const progresses = await Progress.find({ user: userId }).sort({ date: 1 });
      if (!progresses.length) {
        return res.status(200).json({
          success: true,
          message: 'No hay progresos registrados aún.',
          analytics: { progressHistory: [], summary: {} }
        });
      }

      // 🔁 Agrupar por rutina para calcular estadísticas totales
      const analytics = await AnalyticsService.getUserFullAnalytics(userId);

      res.status(200).json({
        success: true,
        message: 'Analíticas generales obtenidas correctamente.',
        analytics
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener analíticas generales.'
      });
    }
  }

  // 📈 Analítica de una rutina específica
  async getRoutineFullAnalytics(req, res) {
    try {
      const userId = req.user._id;
      const { routineId } = req.params;

      if (!mongoose.Types.ObjectId.isValid(routineId)) {
        return res.status(400).json({
          success: false,
          message: 'ID de rutina inválido.'
        });
      }

      const analytics = await AnalyticsService.getRoutineFullAnalytics(userId, routineId);

      if (!analytics || !analytics.progressHistory?.length) {
        return res.status(200).json({
          success: true,
          message: 'No hay progresos registrados para esta rutina.',
          analytics: { progressHistory: [], summary: {} }
        });
      }

      res.status(200).json({
        success: true,
        message: 'Analíticas de la rutina obtenidas correctamente.',
        analytics
      });

    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener analíticas por rutina.'
      });
    }
  }
}

export default new AnalyticsController();
