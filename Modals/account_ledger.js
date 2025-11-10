const { DataTypes } = require("sequelize");
const client = require("../db_config");

const account_ledger_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    head_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    head_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    head_type: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    amount: {
        type: DataTypes.NUMBER,
        defaultValue: 0,
    },
    txn_date: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    depreciation: {
        type: DataTypes.STRING,
        defaultValue: 0,
    },
    pay_mode: {
        type: DataTypes.STRING,
        defaultValue: 0,
    },
    txn_num: {
        type: DataTypes.STRING,
        defaultValue: 0,
    },
    is_deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    doc_pic: {
        type: DataTypes.STRING,
        defaultValue: "",
    }
};

const account_ledger_schema = client.define("account_ledgers", account_ledger_modal);

module.exports = { account_ledger_schema, account_ledger_modal };
