//pov is color which is what user wants to play with
function renderChessBoard(pov) {
  const files = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const ranks = ["1", "2", "3", "4", "5", "6", "7", "8"];
  let html = "";

  const displayRanks = pov === "white" ? [...ranks].reverse() : ranks;
  const displayFiles = pov === "black" ? [...files].reverse() : files;

  html += "<table>";
  displayRanks.forEach((rank) => {
    html += "<tr>";
    displayFiles.forEach((file) => {
      const id = file + rank;
      html += `<td id="${id}" class="box">${id}</td>`;
    });
    html += "</tr>";
  });
  html += `<p>${pov} pov</p>`;
  const container = document.getElementById("main");
  if (container) {
    container.innerHTML = html;
  }
}

renderChessBoard("black");
