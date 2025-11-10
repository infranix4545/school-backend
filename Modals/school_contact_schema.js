const { DataTypes } = require("sequelize");
const client = require("../db_config");
const id_object = require("./id_object");

const school_contacts_modal = {
  type: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  primary: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  name: {
    type: DataTypes.STRING,
    defaultValue: null,
  },
  email: {
    type: DataTypes.STRING,
    defaultValue: null,
  },
  phone: {
    type: DataTypes.BIGINT,
    defaultValue: null,
  },
  qualification: {
    type: DataTypes.STRING,
    defaultValue: null,
  },
  profile: {
    type: DataTypes.STRING,
    defaultValue: null,
  },
  message: {
    type: DataTypes.STRING(2000),
    defaultValue: null,
  },
  deleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
};

const school_contacts = client.define("school_contacts", school_contacts_modal);

module.exports = { school_contacts, school_contacts_modal };
