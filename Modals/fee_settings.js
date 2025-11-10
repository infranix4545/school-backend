const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const fee_settings_modal = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  fee_type: {
    type: DataTypes.STRING,
    defaultValue: null,
  },
  particulars: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
};

const fine_late_table = client.define("fee_settings", fee_settings_modal, {
  timestamps: false,
});

module.exports = { fee_settings_modal, fine_late_table };
