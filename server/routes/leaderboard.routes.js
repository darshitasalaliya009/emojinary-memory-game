const express = require('express');
const router = express.Router();
const LeaderboardController = require('../controllers/leaderboard.controller');

// GET: Fetch Leaderboard
router.get('/', LeaderboardController.getLeaderboard.bind(LeaderboardController));

module.exports = router;

