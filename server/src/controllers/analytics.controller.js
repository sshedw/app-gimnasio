import AnalyticsService from '../services/analytics.services.js';

class AnalyticsController {

  async getRoutineFullAnalytics(req, res) {
    try {
      const data = await AnalyticsService.getRoutineFullAnalytics(req.user._id, req.params.routineId);
      res.status(200).json(data);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

export default new AnalyticsController();
