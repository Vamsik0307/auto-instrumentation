const express = require("express");
const cors = require("cors");
// const dd = require('dd-trace').init({})
//   tags: {
//     pod_name: process.env.KUBERNETES_POD_NAME,
//     node_name: process.env.KUBERNETES_NODE_NAME,
//     // container_name: process.env.KUBERNETES_CONTAINER_NAME
//   }
//   // startupLogs: true,
//   // url: 'http://100.25.29.61:22143/api/v1/otel/trace',
//   // logger: {
//   //   debug: message => console.log(message),
//   //   error: err => console.log(err)
//   // }
// })
// const tags = {};
// for (const env of Object.keys(process.env)) {
//   if (env.startsWith('KUBESENSE_ATTR_')) {
//     tags[env] = process.env[env]
//   }
// }
// const tracer = require('dd-trace').init({tags: {
//   POD_NAME: process.env.KUBESENSE_ATTR_POD_NAME,
//   NODE_NAME: process.env.KUBESENSE_ATTR_NODE_NAME
// }})
const app = express();
app.use(require('express-status-monitor')());
app.use(cors());

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.mongoose
  .connect(db.url, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log("Connected to the database!");
  })
  .catch(err => {
    console.log("Cannot connect to the database!", err);
    process.exit();
  });

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to node application." });
});

app.get("/requests", (req, res) => {
  res.json({requestsLength: requests.length});
});
var requests = [];
app.use(function(req, res, next) {
    requests.push(Date.now());
    next();
});
require("./app/routes/turorial.routes")(app);

// set port, listen for requests
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
