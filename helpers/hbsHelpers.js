var hbs = require("hbs");

function registerHbsHelpers() {
  hbs.registerHelper("renderChessBoard", function (pov) {
    const files = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const ranks = ["1", "2", "3", "4", "5", "6", "7", "8"];

    // Your original logic preserved
    const displayRanks = pov === "white" ? [...ranks].reverse() : ranks;
    const displayFiles = pov === "black" ? [...files].reverse() : files;

    // Start building the string
    let html = "<table>";

    displayRanks.forEach((rank) => {
      html += "<tr>";
      displayFiles.forEach((file) => {
        const id = file + rank;
        // Building the <td> as a string instead of a DOM object
        html += `<td id="${id}" class="box" >
      </td>`;
      });
      html += "</tr>";
    });

    html += "</table>";

    // Adding the pov text paragraph at the end
    html += `<p>${pov} pov</p>`;

    return html;
  });
}

module.exports = { registerHbsHelpers };
