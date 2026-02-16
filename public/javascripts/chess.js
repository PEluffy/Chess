// //pov is color which is what user wants to play with
// function renderChessBoard(pov) {
//   const fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";

//   const ranks = fen.split("/");

//   if (pov === "black") {
//     ranks.reverse();
//     var finalRanks = ranks.map((rank) => {
//       return rank.split("").reverse().join("");
//     });
//   } else {
//     finalRanks = ranks;
//   }
//   console.log(finalRanks);

//   const pieces = {
//     // Black pieces (lowercase in FEN)
//     k: "\u265A", // ♚ Black Chess King
//     q: "\u265B", // ♛ Black Chess Queen
//     r: "\u265C", // ♜ Black Chess Rook
//     b: "\u265D", // ♝ Black Chess Bishop
//     n: "\u265E", // ♞ Black Chess Knight
//     p: "\u265F", // ♟ Black Chess Pawn

//     // White pieces (uppercase in FEN)
//     K: "\u2654", // ♔ White Chess King
//     Q: "\u2655", // ♕ White Chess Queen
//     R: "\u2656", // ♖ White Chess Rook
//     B: "\u2657", // ♗ White Chess Bishop
//     N: "\u2658", // ♘ White Chess Knight
//     P: "\u2659", // ♙ White Chess Pawn
//   };

//   const container = document.getElementById("main");
//   if (!container) return;

//   container.innerHTML = "";
//   const table = document.createElement("table");

//   finalRanks.forEach((rank) => {
//     const tr = document.createElement("tr");

//     rank.split("").forEach((boxContent) => {
//       if (pieces[boxContent]) {
//         const td = document.createElement("td");
//         td.textContent = pieces[boxContent];
//         td.className = "box";
//         tr.appendChild(td);
//       }
//       console.log(+boxContent);
//       for (let i = 0; i < +boxContent; i++) {
//         const td = document.createElement("td");
//         td.className = "box";
//         td.textContent = " ";
//         tr.appendChild(td);
//       }
//     });
//     table.appendChild(tr);
//   });
//   container.appendChild(table);
//   const p = document.createElement("p");
//   p.textContent = `${pov} pov`;
//   container.appendChild(p);
// }

//parameter fen

let selectedSquare;
let validTargets = [];
let currentFen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

document.addEventListener("DOMContentLoaded", () => {
  const squares = document.querySelectorAll(".box");
  squares.forEach((square) => {
    square.addEventListener("click", async () => {
      //if click is on the targets
      if (square.classList.contains("highlight") && selectedSquare) {
        console.log("validating move");
        const response = await validateMove(selectedSquare, square.id);
        const newFen = response.validated_move.board_after_move.fen;
        currentFen = newFen;
        clearBoard();
        placePieces(currentFen);

        const engineFenResponse = await enginePlay(currentFen);
        const engineFen = engineFenResponse.move_made.board_after_move.fen;
        clearBoard();
        placePieces(engineFen);
        return;
      }
      //if click is not in the targets
      selectedSquare = square.id;
      const squareId = square.id;
      const possibleMoves = await getPossibleMoves(squareId);
      validTargets.push(possibleMoves.possible_moves);
      console.log(selectedSquare, validTargets);
      highlightPossibleMoveSquares(possibleMoves.possible_moves, squareId);
    });
  });
});

function highlightPossibleMoveSquares(possibleMoves, from) {
  document
    .querySelectorAll(".box")
    .forEach((s) => s.classList.remove("highlight"));
  document
    .querySelectorAll(".box")
    .forEach((s) => s.classList.remove("selected-piece"));
  console.log(from);
  const source = document.getElementById(from);
  console.log(source);
  if (source) source.classList.add("selected-piece");
  if (possibleMoves) {
    possibleMoves.forEach((move) => {
      console.log(move);
      const target = document.getElementById(move.to);
      if (target) target.classList.add("highlight");
    });
  }
}

const columns = {
  1: "A",
  2: "B",
  3: "C",
  4: "D",
  5: "E",
  6: "F",
  7: "G",
  8: "H",
};
function placePieces(fen) {
  const pieces = {
    // Black pieces (lowercase in FEN)
    k: "\u265A", // ♚ Black Chess King
    q: "\u265B", // ♛ Black Chess Queen
    r: "\u265C", // ♜ Black Chess Rook
    b: "\u265D", // ♝ Black Chess Bishop
    n: "\u265E", // ♞ Black Chess Knight
    p: "\u265F", // ♟ Black Chess Pawn
    // White pieces (uppercase in FEN)
    K: "\u2654", // ♔ White Chess King
    Q: "\u2655", // ♕ White Chess Queen
    R: "\u2656", // ♖ White Chess Rook
    B: "\u2657", // ♗ White Chess Bishop
    N: "\u2658", // ♘ White Chess Knight
    P: "\u2659", // ♙ White Chess Pawn
  };
  let row = 1;
  let column = 1;
  for (let i = 0; i < fen.length; i++) {
    let c = fen.charAt(i);
    if (c === "/") {
      row++;
      column = 1;
      continue;
    }
    if (c === " ") break;
    if (!isNaN(c)) {
      column += +c;
      continue;
    }
    let unicode = pieces[c];
    let square = columns[column] + (9 - row).toString();
    let sq = document.getElementById(square);
    if (sq) sq.textContent = unicode;
    column++;
  }
}
function clearBoard() {
  document.querySelectorAll(".box").forEach((square) => {
    square.textContent = "";
  });
}

async function getPossibleMoves(from) {
  let res = await fetch(`/moves/${from}`);
  console.log(res);
  return res.json();
}
async function validateMove(from, to) {
  let data = {
    method: "GET",
  };
  console.log(from, to);
  let url_params = new URLSearchParams(`from=${from}&to=${to}`);
  let res = await fetch("/engine/validate?" + url_params.toString(), data);
  let json = await res.json();
  return json;
}
async function enginePlay(fen) {
  let data = {
    method: "GET",
  };
  let url_params = new URLSearchParams(`fen=${fen}`);
  let res = await fetch("/engine/play?" + url_params.toString(), data);
  let json = await res.json();
  console.log("move made by engine ");
  console.log(json);
  return json;
}
