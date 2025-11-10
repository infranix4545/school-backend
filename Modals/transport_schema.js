const { DataTypes } = require("sequelize")
const client = require("../db_config")

const transport_modal = {
    transport_type: {
        type: DataTypes.INTEGER,  //1=rickshaw,2=bus,3=van
        allowNull: false
    },
    vehicle_num: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    driver: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    conductor: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    gps_id: {
        type: DataTypes.STRING,
        defaultValue: "-"
    },
    current_lat: {
        type: DataTypes.FLOAT,
        allowNull: true
    },
    current_long: {
        type: DataTypes.FLOAT,
        allowNull: true
    },
    is_online: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    capacity: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    session: {
        type: DataTypes.STRING,
        defaultValue: ""
    }
}

const transport_schema = client.define('transports_table', transport_modal)

module.exports = {
    transport_modal,
    transport_schema
}