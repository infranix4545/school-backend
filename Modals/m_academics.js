const { DataTypes } = require("sequelize");
const client = require("../db_config");

const m_academics_modal = {
  title: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  description: {
    type: DataTypes.STRING(2000),
    defaultValue: "",
  },
  academic_img: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  classes: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  class_names: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
};

const m_academics = client.define("m_academics", m_academics_modal);

module.exports = { m_academics, m_academics_modal };
