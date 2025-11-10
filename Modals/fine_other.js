const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const fine_other_modal = {
    fine_head: {
        type: DataTypes.STRING,
        defaultValue: "-"
    },
    amount: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    fine_status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}

const fine_other_table = client.define('fine_other_fee', fine_other_modal)
module.exports = { fine_other_modal, fine_other_table };