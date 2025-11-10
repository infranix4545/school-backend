const { DataTypes } = require("sequelize");
const client = require("../db_config");

const fee_headers_modal = {
  fee_header: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  classes: {
    type: DataTypes.STRING, //0 = all classes
    allowNull: false,
  },
  class_names: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  session: {
    type: DataTypes.STRING,
    allowNull: null,
  },
  extra_fee: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  deleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  fee_serial: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  is_prospectus: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
};

const fee_headers = client.define("fee_headers", fee_headers_modal);

module.exports = { fee_headers, fee_headers_modal };
