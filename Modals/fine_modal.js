const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const fine_modal = {
    reg_no:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    purpose: {
        type: DataTypes.STRING,
        defaultValue: "-"
    },
    amount: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    description: {
        type: DataTypes.STRING,
        defaultValue: "-"
    },
    paid: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    cancelled: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const fine_table = client.define('fine_table', fine_modal)
module.exports = { fine_modal, fine_table };