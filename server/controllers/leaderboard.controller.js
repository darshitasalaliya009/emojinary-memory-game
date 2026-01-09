const LeaderboardService = require('../services/leaderboard.service');

class LeaderboardController {
  async getLeaderboard(req, res) {
    try {
      const { difficulty, limit = 10 } = req.query;
      const leaderboard = await LeaderboardService.getLeaderboard(difficulty, parseInt(limit));
      res.json(leaderboard);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new LeaderboardController();

