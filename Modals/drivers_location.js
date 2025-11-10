const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const drivers_location_modal = {
    vehicle_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    driver_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    current_lat: {
        type: DataTypes.NUMBER(10, 2),
        defaultValue: 0
    },
    current_long: {
        type: DataTypes.NUMBER(10, 2),
        defaultValue: 0
    }
}

const drivers_location_table = client.define('drivers_location', drivers_location_modal)
module.exports = { drivers_location_modal, drivers_location_table };