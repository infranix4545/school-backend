const { DataTypes } = require("sequelize");
const client = require("../db_config");

const loginHistoryModal = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  login_date_time: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  logout_date_time: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  request_ip: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  platform: {
    type: DataTypes.STRING,
    allowNull: false,
  },
};

const login_history = client.define("login_histories", loginHistoryModal);

module.exports = { login_history, loginHistoryModal };
