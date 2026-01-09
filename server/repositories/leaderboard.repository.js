const scoreRepository = require('./score.repository');

class LeaderboardRepository {
  async getTopScores(difficulty, limit) {
    // Get all scores from the shared repository
    const allScores = scoreRepository.getAllScores();

    // Filter by difficulty if provided
    let filteredScores = difficulty 
      ? allScores.filter(score => score.difficulty === difficulty)
      : allScores;

    // Sort by score (descending) and take top N
    const topScores = filteredScores
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return topScores;
  }
}

module.exports = new LeaderboardRepository();

