const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const router = require("./Routes");
const session = require("express-session");
const  cookieParser = require("cookie-parser");
const morgan = require('morgan')
const compression = require('compression')

const app = express();
const port = 5500;

app.set("trust proxy", 1);
app.use(cookieParser());
app.use(morgan("dev"));
app.use(compression())
app.use(
  bodyParser.urlencoded({
    extended: true,
    limit: "50mb",
    parameterLimit: 50000,
  })
);
app.use(bodyParser.json({ limit: "50mb" }));
app.use(
  cors({
    origin:true,
    credentials: true,
    methods: ["GET", "POST", "DELETE", "UPDATE", "PUT", "PATCH"],
  })                                                                                                                                                                                                                                                                                                                                                                                                                                                  
);


app.use("/v1", router);
app.use("/v1/files", express.static("./Files"));
app.listen(port, () => {
  console.log("Port running at " + port);
});
