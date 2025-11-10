const client = require('../db_config');
const { DataTypes } = require('sequelize');

const time_table_description_modal = {
    tt_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    description: {
        type: DataTypes.STRING,
        defaultValue: ''
    }
}

const time_table_description_schema = client.define('time_table_description', time_table_description_modal)


module.exports = { time_table_description_schema, time_table_description_modal }