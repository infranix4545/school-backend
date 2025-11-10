const { DataTypes } = require("sequelize");
const client = require("../db_config");
const id_object = require("./id_object");

const shifts_modal = {
    shift_from: {
        type: DataTypes.STRING,
        defaultValue: null
    },
    shift_to: {
        type: DataTypes.STRING,
        defaultValue: null
    },
    session_from: {
        type: DataTypes.INTEGER,
        defaultValue: null
    },
    session_to: {
        type: DataTypes.INTEGER,
        defaultValue: null
    },
    period: {
        type: DataTypes.STRING,
        defaultValue: null
    },
    interval: {
        type: DataTypes.STRING,
        defaultValue: null
    },
    break_after: {
        type: DataTypes.STRING,
        defaultValue: null
    },
    week_off_from: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    week_off_to: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    session_year: {
        type: DataTypes.STRING,
        defaultValue: '',
    }
}

const shifts_table = client.define('shifts_table', shifts_modal)

module.exports = { shifts_table, shifts_modal }