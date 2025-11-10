const client = require("../db_config");
const { DataTypes } = require("sequelize");
const facility_media_modal = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true, // Automatically increments ID
  },
  facility_id: {
    type: DataTypes.INTEGER,
    allowNUll: false,
  },
  media_name: {
    type: DataTypes.STRING,
    allowNUll: false,
  },
  media_type: {
    type: DataTypes.INTEGER, //1=photo,2=video
    allowNUll: false,
  },
  createdAt: {
    type: DataTypes.DATE, // Timestamp for creation
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE, // Timestamp for updates
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
};

const facility_media = client.define("facility_media", facility_media_modal);

module.exports = { facility_media, facility_media_modal };
