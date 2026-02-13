var express = require("express");
var router = express.Router();

const DEFAULT_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
let currentFen = DEFAULT_FEN;

/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", {
    title: "Chess Board",
    pov: "white",
  });
});
/* TASK 2.1: Get possible moves for a specific square */
router.get("/moves/:square", function (req, res) {
  const moveGen = req.app.get("moveGen");
  const requestedSquare = req.params.square.toUpperCase();

  const requestData = {
    current_board: {
      // Added the missing FEN parameters
      fen: currentFen,
    },
    from: requestedSquare,
  };

  moveGen.getPossibleMoves(requestData, (err, response) => {
    if (err) {
      console.error("VSR Error:", err);
      // This will help you see the exact string the server rejected
      return res.status(500).json({ error: err.details });
    }
    res.json(response);
  });
});

router.get("/engine/validate", function (req, res, next) {
  let moveGen = req.app.get("moveGen");
  let from = String(req.query.from || "").toUpperCase();
  let to = String(req.query.to || "").toUpperCase();

  const requestData = {
    move_to_validate: {
      board_before_move: {
        fen: currentFen,
      },
      from,
      to,
    },
  };
  console.log(requestData);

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
      currentFen = nextFen;
    }
    console.log(nextFen);
    res.json(response);
  });
});

router.get("/news", function (req, res, next) {
  res.render("news", { title: "Chess news" });
});

module.exports = router;
