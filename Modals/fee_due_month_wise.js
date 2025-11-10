const { DataTypes } = require("sequelize");
const client = require("../db_config");

const fee_due_month_wise_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    p_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    fee_month: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    paid_subject_exempt: {
        type: DataTypes.NUMBER,
        defaultValue: 0
    },
    transport_exempt: {
        type: DataTypes.NUMBER,
        defaultValue: 0
    },
    amount_due: {
        type: DataTypes.DECIMAL,
        defaultValue: 0
    },
    exempt: {
        type: DataTypes.DECIMAL, // or FLOAT
        defaultValue: 0,
    },
    paid_subject: {
        type: DataTypes.DECIMAL,
        defaultValue: 0,
    },
    transport: {
        type: DataTypes.DECIMAL, // or FLOAT
        defaultValue: 0,
    },
    rct_no: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    session: {
        type: DataTypes.STRING,
        defaultValue: "",
    },
    is_paid: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    // status: {
    //     type: DataTypes.BOOLEAN,
    //     defaultValue: true,
    // },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    }
};

const fee_due_month_wise_schema = client.define("fee_due_month_wise", fee_due_month_wise_modal);

module.exports = { fee_due_month_wise_schema, fee_due_month_wise_modal };
