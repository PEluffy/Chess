const crypto = require("crypto");

const COOKIE_NAME = "game-id";
const DEFAULT_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

function withGameState(req, res, onGameState) {
  const cookieValue = req.cookies[COOKIE_NAME];
  let gameId = cookieValue;

  if (!gameId || !req.app.locals[gameId]) {
    gameId = crypto.randomUUID();
    req.app.locals[gameId] = { fen: DEFAULT_FEN };
    res.cookie(COOKIE_NAME, gameId);
  }

  const gameState = req.app.locals[gameId];
  return onGameState(gameState);
}

module.exports = { withGameState, DEFAULT_FEN };
