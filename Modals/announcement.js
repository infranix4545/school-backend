const { DataTypes } = require("sequelize");
const client = require("../db_config");

const announcement_modal = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  announcement_date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  link: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
};

const announcement = client.define("announcements", announcement_modal, {
  timestamps: false,
});

module.exports = { announcement, announcement_modal };
