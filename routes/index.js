var express = require("express");
var router = express.Router();
const { withGameState } = require("../helpers/gameState");

/* GET home page. */
router.get("/", function (req, res) {
  withGameState(req, res, (gameState) => {
    res.render("index", {
      title: "Chess Board",
      pov: "white",
      fen: gameState.fen,
    });
  });
});
/* TASK 2.1: Get possible moves for a specific square */
router.get("/moves/:square", function (req, res) {
  withGameState(req, res, (gameState) => {
    const moveGen = req.app.get("moveGen");
    const requestedSquare = req.params.square.toUpperCase();

    const requestData = {
      current_board: {
        fen: gameState.fen,
      },
      from: requestedSquare,
    };

    moveGen.getPossibleMoves(requestData, (err, response) => {
      if (err) {
        console.error("VSR Error:", err);
        return res.status(500).json({ error: err.details });
      }
      res.json(response);
    });
  });
});

router.get("/engine/validate", function (req, res) {
  withGameState(req, res, (gameState) => {
    let moveGen = req.app.get("moveGen");
    let from = String(req.query.from || "").toUpperCase();
    let to = String(req.query.to || "").toUpperCase();

    const requestData = {
      move_to_validate: {
        board_before_move: {
          fen: gameState.fen,
        },
        from,
        to,
      },
    };

    moveGen.validate(requestData, (err, response) => {
      if (err) {
        console.error("VSR Error:", err);
        return res.status(500).json({ error: err.details || "VSR error" });
      }
      const nextFen =
        response &&
        response.validated_move &&
        response.validated_move.board_after_move
          ? response.validated_move.board_after_move.fen
          : null;
      if (nextFen) {
        gameState.fen = nextFen;
      }
      res.json(response);
    });
  });
});

router.get("/engine/play", function (req, res) {
  withGameState(req, res, (gameState) => {
    let moveGen = req.app.get("moveGen");
    const requestData = {
      current_board: {
        fen: gameState.fen,
      },
    };
    moveGen.play(requestData, (err, response) => {
      if (err) {
        console.error("VSR Error:", err);
        return res.status(500).json({ error: err.details || "VSR error" });
      }

      const nextFen =
        response && response.move_made && response.move_made.board_after_move
          ? response.move_made.board_after_move.fen
          : null;
      if (nextFen) {
        gameState.fen = nextFen;
      }

      res.json(response);
    });
  });
});
router.get("/news", function (req, res) {
  res.render("news", { title: "Chess news" });
});

module.exports = router;
