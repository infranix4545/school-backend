const { DataTypes } = require("sequelize");
const client = require("../db_config");
const id_object = require("./id_object");

const m_school_modal = {
  // ...id_object,
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  phone: {
    type: DataTypes.BIGINT,
    defaultValue: 0,
  },
  contact_person: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  db_name: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1, // 0=disabled,1=active
  },
  deleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  website: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  admin_url: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  user_name: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  board: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  affiliation_no: {
    type: DataTypes.BIGINT,
    // allowNull: false
  },
  branch_code: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  short_name: {
    type: DataTypes.STRING(),
    defaultValue: "-",
  },
  desc: {
    type: DataTypes.STRING(1000),
    defaultValue: "-",
  },
  bio_img: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  state: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lat: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  long: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  logo_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cover_name: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  board_name: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  login_img: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  sub_area: {
    type: DataTypes.STRING,
    defaultValue: "-",
  }
};

const m_school_database = client.define("m_schools", m_school_modal);

module.exports = { m_school_database, m_school_modal };
