const { DataTypes } = require("sequelize");
const client = require("../db_config");

const promotion_Modal = {
  class_id: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  s_reg_no: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  section_id: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  class_name: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  section_name: {
    type: DataTypes.STRING,
    defaultValue: "-",
  },
  session: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  roll_num: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  exempted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  transport_opt: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  paid_subject: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  // management: {
  //   type: DataTypes.BOOLEAN,
  //   defaultValue: false,
  // },
  exempt_reason: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  student_type_2: {
    type: DataTypes.INTEGER, //General=0    Management=1   RTE=2    
    defaultValue: 0,
    Comment: "// General=0    Management=1   RTE=2"
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  deleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  is_promoted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  is_new: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
};

const promotion_schema = client.define("promotion_table", promotion_Modal);

module.exports = { promotion_schema, promotion_Modal };
