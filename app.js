var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var hbs = require("hbs");
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const protoOptions = {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
};
var PROTO_PATH = path.join(__dirname, "protos", "move_generator.proto");

var packageDefinition = protoLoader.loadSync(PROTO_PATH, protoOptions);
var moveGenDef = grpc.loadPackageDefinition(packageDefinition).move_generator;

let moveGen = new moveGenDef.MoveGenerator(
  "vsrstud02.informatik.tu-chemnitz.de:50051",
  grpc.credentials.createInsecure(),
);

var app = express();
app.set("moveGen", moveGen);

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "hbs");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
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

app.use("/", indexRouter);
app.use("/users", usersRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
