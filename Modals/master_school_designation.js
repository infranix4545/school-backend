const { DataTypes } = require("sequelize");
const client = require("../db_config");
const m_designations_modal = {
  designation: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  desig_type: {
    type: DataTypes.INTEGER,
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  other_skill: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
};

const m_designations_databse = client.define(
  "m_designations",
  m_designations_modal
);

module.exports = { m_designations_databse, m_designations_modal };
