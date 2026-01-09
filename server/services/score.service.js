const ScoreRepository = require('../repositories/score.repository');

class ScoreService {
  async submitScore(scoreData) {
    try {
      const newScore = await ScoreRepository.createScore(scoreData);
      return newScore;
    } catch (error) {
      throw new Error(`Failed to submit score: ${error.message}`);
    }
  }

  async getUserScores(userId) {
    try {
      const scores = await ScoreRepository.getScoresByUserId(userId);
      return scores;
    } catch (error) {
      throw new Error(`Failed to fetch user scores: ${error.message}`);
    }
  }
}

module.exports = new ScoreService();

