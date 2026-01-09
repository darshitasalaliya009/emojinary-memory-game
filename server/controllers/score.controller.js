const ScoreService = require('../services/score.service');

class ScoreController {
  async submitScore(req, res) {
    try {
      const { userId, score, difficulty, livesRemaining, timeTaken } = req.body;

      if (!userId || score === undefined || !difficulty) {
        return res.status(400).json({ 
          error: "userId, score, and difficulty are required" 
        });
      }

      const newScore = await ScoreService.submitScore({
        userId,
        score: Number(score),
        difficulty,
        livesRemaining: livesRemaining || 0,
        timeTaken: timeTaken || 0,
      });

      res.status(201).json({ 
        message: "Score saved successfully", 
        score: newScore 
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getUserScores(req, res) {
    try {
      const { userId } = req.params;
      const scores = await ScoreService.getUserScores(userId);
      res.json(scores);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ScoreController();

