const LeaderboardRepository = require('../repositories/leaderboard.repository');

class LeaderboardService {
  async getLeaderboard(difficulty, limit) {
    try {
      const scores = await LeaderboardRepository.getTopScores(difficulty, limit);
      return scores;
    } catch (error) {
      throw new Error(`Failed to fetch leaderboard: ${error.message}`);
    }
  }
}

module.exports = new LeaderboardService();

