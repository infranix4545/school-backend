const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const fine_late_modal = {
    deposite_date: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    fine_per_day: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    max_limit: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    fine_status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}

const fine_late_table = client.define('fine_late_fee', fine_late_modal)
module.exports = { fine_late_modal, fine_late_table };