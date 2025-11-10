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

// app.use(
//   session({
//     key: "userData",
//     secret:
//       "78h4f8hig54gwyiy@34yr43ukhtr32iuou4t4hgjbvtrhv784nio34itjhiu4gfc749bu42u3gut34",
//     resave: false,
//     saveUninitialized: false,
//       cookie: {
//       maxAge: 60 * 60 * 24 * 1000,
//       httpOnly: true,
//       sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
//        secure: process.env.NODE_ENV === "production", // only true on HTTPS
// },
//   })
// );

app.use("/v1", router);
app.use("/v1/files", express.static("./Files"));
app.listen(port, () => {
  console.log("Port running at " + port);
});
