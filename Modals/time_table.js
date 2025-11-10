const client = require('../db_config');
const { DataTypes } = require('sequelize');

const time_table_modal = {
    class_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    section_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    session: {
        type: DataTypes.STRING,
        allowNull: false
    },
    subject_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    time_period: {
        type: DataTypes.STRING,
        allowNull: false
    },
    shift_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    days: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    description: {
        type: DataTypes.STRING,
        defaultValue: ''
    }
}

const time_table_schema = client.define('time_table', time_table_modal)


module.exports = { time_table_schema, time_table_modal }