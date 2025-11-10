const { DataTypes } = require("sequelize");
const client = require("../db_config");

const m_designations_modal = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  designation: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  desig_type: {
    type: DataTypes.INTEGER,
  },
  other_skill: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
};

const m_designation = client.define("m_designation", m_designations_modal);

module.exports = { m_designation, m_designations_modal };
