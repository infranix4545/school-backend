const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const transaction_modal = {
  // id: {
  //     type: DataTypes.INTEGER,
  //     autoIncrement: true,
  //     primaryKey: true,
  //     initialAutoIncrement: 1000
  // },
  rct_id: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  p_id: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  paid_amt: {
    type: DataTypes.INTEGER,
  },
  amt_due: {
    type: DataTypes.INTEGER,
  },
  rebate: {
    type: DataTypes.INTEGER,
  },
  exemption_amt: {
    type: DataTypes.INTEGER,
  },
  installments: {
    type: DataTypes.STRING,
  },
  installment_months: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  collection_exec_id: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  session: {
    type: DataTypes.STRING,
  },
  txn_no: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  pay_mode: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  payment_gateway: {
    type: DataTypes.STRING,
    defaultValue: "PayPal",
  },
  balance: {
    type: DataTypes.INTEGER,
  },
  final_balance: {
    type: DataTypes.INTEGER,
    defaultValue: 0,

  },
  cancel_status: {
    type: DataTypes.INTEGER, //1=Cancel
    defaultValue: 0,
  },
  txn_date: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW,
  },
  fee_remark: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  cancel_date: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW,
  },
  cancelled_by_id: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  cancel_remark: {
    type: DataTypes.STRING,
    defaultValue: "",
  },
  is_prospectus: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
};

const transaction_schema = client.define(
  "transaction_table",
  transaction_modal
);

module.exports = {
  transaction_modal,
  transaction_schema,
};
