const { DataTypes } = require("sequelize");
const client = require("../db_config");

const paid_student_installments_modal = {
  // reg_no: {
  //     type: DataTypes.INTEGER,
  //     defaultValue:0
  // },
  promotion_id: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  max_installments: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  paid_installments: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  next_due_month: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  // session: {
  //     type: DataTypes.STRING,
  //     defaultValue:0
  // },
  fee_balance: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  last_paid: {
    type: DataTypes.DATE,
    defaultValue: null,
  },
  last_paid_amt: {
    type: DataTypes.STRING,
    defaultValue: 0,
  },
  last_receipt_no: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  transaction_data: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  session: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  is_deleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
};

const paid_student_installments = client.define(
  "paid_student_installments",
  paid_student_installments_modal
);

module.exports = { paid_student_installments, paid_student_installments_modal };
