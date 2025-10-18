import AnalyticsService from '../services/analytics.services.js';

class AnalyticsController {

  // 📊 Obtener las analíticas completas de una rutina
  async getRoutineFullAnalytics(req, res) {
    try {
      // Verificar autenticación del usuario
      if (!req.user || !req.user._id) {
        return res.status(401).json({
          success: false,
          message: 'Usuario no autenticado.'
        });
      }

      // Validar que venga el ID de la rutina
      if (!req.params.routineId) {
        return res.status(400).json({
          success: false,
          message: 'El ID de la rutina es obligatorio.'
        });
      }

      // Obtener datos analíticos
      const analytics = await AnalyticsService.getRoutineFullAnalytics(req.user._id, req.params.routineId);

      // Si no hay datos registrados
      if (!analytics || (analytics.message && analytics.message.includes('No hay progresos'))) {
        return res.status(200).json({
          success: true,
          message: 'No hay progresos registrados para esta rutina.',
          analytics: []
        });
      }

      // Retornar estadísticas
      return res.status(200).json({
        success: true,
        message: 'Analíticas obtenidas correctamente.',
        analytics
      });

    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Error al obtener las analíticas.'
      });
    }
  }
}

export default new AnalyticsController();
