var path = require("path");
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const protoOptions = {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
};
var PROTO_PATH = path.join(__dirname, "..", "protos", "move_generator.proto");
var packageDefinition = protoLoader.loadSync(PROTO_PATH, protoOptions);
var moveGenDef = grpc.loadPackageDefinition(packageDefinition).move_generator;
let moveGen = new moveGenDef.MoveGenerator(
  "vsrstud02.informatik.tu-chemnitz.de:50051",
  grpc.credentials.createInsecure(),
);
module.exports = moveGen;
