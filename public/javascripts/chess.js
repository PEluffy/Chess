//pov is color which is what user wants to play with
function renderChessBoard(pov) {
  const files = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const ranks = ["1", "2", "3", "4", "5", "6", "7", "8"];

  const container = document.getElementById("main");
  if (!container) return;

  container.innerHTML = "";
  const table = document.createElement("table");

  const displayRanks = pov === "white" ? [...ranks].reverse() : ranks;
  const displayFiles = pov === "black" ? [...files].reverse() : files;

  displayRanks.forEach((rank) => {
    const tr = document.createElement("tr");
    displayFiles.forEach((file) => {
      const id = file + rank;
      const td = document.createElement("td");
      td.id = id;
      td.className = "box";
      td.textContent = id;
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });
  container.appendChild(table);
  const p = document.createElement("p");
  p.textContent = `${pov} pov`;
  container.appendChild(p);
}
