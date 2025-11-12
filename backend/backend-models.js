// models/GameSession.js
const mongoose = require('mongoose');

const GameSessionSchema = new mongoose.Schema({
  team1: {
    name: { type: String, required: true },
    members: [String],
    score: { type: Number, default: 0 }
  },
  team2: {
    name: { type: String, required: true },
    members: [String],
    score: { type: Number, default: 0 }
  },
  totalRounds: { type: Number, required: true },
  completedRounds: { type: Number, default: 0 },
  winner: String,
  questionsUsed: [Number],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('GameSession', GameSessionSchema);

// models/UsedQuestion.js
const mongoose = require('mongoose');

const UsedQuestionSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true },
  questionIds: [Number],
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('UsedQuestion', UsedQuestionSchema);