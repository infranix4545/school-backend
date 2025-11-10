const client = require("../db_config");
const { DataTypes } = require("sequelize");
const id_object = require("./id_object");

const exams_modal = {
  exam_name: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  exam_serial: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  exam_type: {
    type: DataTypes.INTEGER, //1=Subject-wise,2=Full Exam,
    defaultValue: 1,
  },
  min_marks: {
    type: DataTypes.DOUBLE,
    defaultValue: 0,
  },
  max_marks: {
    type: DataTypes.DOUBLE,
    defaultValue: 0,
  },
  weightage: {
    type: DataTypes.DOUBLE,
    defaultValue: 0,
  },
  session: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  status: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  exam_term: {
    type: DataTypes.INTEGER, //1/2/3
    defaultValue: 1,
  }
};

const exams = client.define("exams", exams_modal);

module.exports = { exams, exams_modal };
