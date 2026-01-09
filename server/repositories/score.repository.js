// In-memory storage (Replace with database in production)
let scores = [];
let scoreIdCounter = 1;

class ScoreRepository {
  async createScore(scoreData) {
    const newScore = {
      id: scoreIdCounter++,
      ...scoreData,
      date: new Date().toISOString()
    };

    scores.push(newScore);
    console.log(`New Score Submitted: ${scoreData.userId} - ${scoreData.score}`);

    return newScore;
  }

  async getScoresByUserId(userId) {
    return scores.filter(score => score.userId === userId);
  }

  getAllScores() {
    return scores;
  }
}

const scoreRepository = new ScoreRepository();

module.exports = scoreRepository;

