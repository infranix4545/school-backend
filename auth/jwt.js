const jwt = require('jsonwebtoken');
const { Op, Sequelize, DataTypes, where, literal, fn, col } = require("sequelize");
const db_connect = require("../Utilities/Db_connect");
const { staff_modal } = require('../Modals/staff_modal');

const userauth = async (req, res, next) => {
  try {
    // Get token from cookie or Authorization header
    // const token = req.cookies?.secret;
    const token =
      req.cookies?.token ||
      (req.headers.authorization?.startsWith("Bearer ") &&
        req.headers.authorization.split(" ")[1]);
    // console.log("request+++++++++++++++++++++++++++++++++++++++", req.cookies?.token)
    // console.log("token=====================================", token)
    const { session_data } = req.body;
    const { db_name } = session_data;
    // if (!db_name) {
    //   return res.status(400).json({ success: false, message: "Database name missing" });
    // }
    const new_conn = db_connect(db_name);
    const staff_schema = new_conn.define("staff", staff_modal);
    if (!token) {
      return res.status(401).json({ success: false, message: "Token not provided" });
    }
    let payload;
    try {
      payload = jwt.verify(token, 'dimora@7000');
    } catch (err) {
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }

    const user_name = payload.email;
    if (!user_name) {
      return res.status(400).json({ success: false, message: "UserName missing in token" });
    }
    
    const user = await staff_schema.findOne({
      where: { email: user_name },
    });


    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

       const now = Math.floor(Date.now() / 1000); 

  
    if (!user.lastActiveAt) {
      user.lastActiveAt = now;
      await user.save();
    }

    const idleTime = now - user.lastActiveAt;
    // console.log(`User: ${user_name} | Idle time: ${idleTime}s`);

    if (idleTime > 20*30) {
      return res.status(401).json({
        success: false,
        message: "Session expired due to inactivity",
      });
    }

 
     user.lastActiveAt = now;
       await user.save();


    // console.log("user==========", user)
    req.payload = payload;
    req.token = token;

    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Authentication failed",
      error: err.message,
    });
  }
};

module.exports = userauth;