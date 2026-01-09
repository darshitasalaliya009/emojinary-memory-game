const express = require('express');
const router = express.Router();
const ScoreController = require('../controllers/score.controller');

// POST: Submit new score
router.post('/', ScoreController.submitScore.bind(ScoreController));

// GET: Get user scores
router.get('/user/:userId', ScoreController.getUserScores.bind(ScoreController));

module.exports = router;

