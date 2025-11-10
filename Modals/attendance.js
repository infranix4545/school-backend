const client = require("../db_config");
const { DataTypes } = require("sequelize");

const   attendance_modal = {
  p_id: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  // present: {
  //   type: DataTypes.BOOLEAN,
  //   defaultValue: true,
  // },
  present_date: {
    type: DataTypes.DATEONLY,
  },
  RFIDCard_no: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  present: {
    type: DataTypes.VIRTUAL,
    get() {
      return true; // Always true when attendance exists
    },
  },
  session: {
    type: DataTypes.STRING,
    allowNull: true,
  },
};

const attendance_schema = client.define("m_attendance", attendance_modal);

module.exports = { attendance_schema, attendance_modal };
