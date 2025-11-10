const { DataTypes } = require("sequelize");
const client = require("../db_config");

const ledger_payhead_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    head_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    head_type: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    
    depreciation: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    is_deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    }
};

const ledger_payhead_schema = client.define("account_payheads", ledger_payhead_modal);

module.exports = { ledger_payhead_schema, ledger_payhead_modal };
