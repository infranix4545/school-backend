const { DataTypes } = require("sequelize");
const client = require("../db_config");

const m_enquiry_modal = {
  name: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  email: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  phone: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  enquiry_option: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  message: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
};

const m_enquiry = client.define("m_enquiry", m_enquiry_modal);

module.exports = { m_enquiry, m_enquiry_modal };
