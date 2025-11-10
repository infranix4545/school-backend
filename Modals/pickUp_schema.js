const { DataTypes } = require('sequelize');
const client = require('../db_config');

const pickup_modal = {
    location_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    distance: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    session: {
        type: DataTypes.STRING,
        defaultValue: ""
    },
}

const pickup_schema = client.define('pickups_table', pickup_modal)


module.exports = { pickup_schema, pickup_modal }