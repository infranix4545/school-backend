const { DataTypes } = require("sequelize");
const client = require("../db_config");

const transaction_detail_modal = {
  fee_collection_id: {
    type: DataTypes.INTEGER,
  },
  fee_head_id: {
    type: DataTypes.INTEGER,

    //-------Correct-------//
    //Normal fee =0
    // FeeBalance = -1
    // Fine LateFee = -2
    // FineOther = -3
    // Transport =-4
    // Subject=-5
    //extra fee =-6
  },
  fee_head_name: {
    type: DataTypes.STRING,
  },
  amount: {
    type: DataTypes.INTEGER,
  },
  exemption: {
    type: DataTypes.INTEGER,
  },
  fee_type: {
    type: DataTypes.INTEGER,

    //-------Correct-------//
    //Normal fee = 0
    // FeeBalance = 1
    // Fine LateFee = 2
    // FineOther = 3
    // Transport =4
    // Subject=5
    //extra fee =6
  },
  cancel_status: {
    type: DataTypes.INTEGER, //1=Cancel
    defaultValue: 0,
  },
  fee_head_serial: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
};

const transaction_detail_schema = client.define(
  "transaction_detail_table",
  transaction_detail_modal
);

module.exports = {
  transaction_detail_modal,
  transaction_detail_schema,
};
