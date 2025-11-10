const { DataTypes } = require('sequelize');
const client = require('../db_config');

const student_transport_modal = {
    promotion_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    pickup_point: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    charge: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    route_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    vehicle_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    trip_type: {
        type: DataTypes.INTEGER,
        enum: [1, 2], //1=one way,2=two way
        defaultValue: 2
    },
    session: {
        type: DataTypes.STRING,
        defaultValue: 0
    },
    exemption: {
        type: DataTypes.NUMBER,
        defaultValue: 0
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    start_month: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}
const student_transport = client.define('student_transports', student_transport_modal)


module.exports = { student_transport, student_transport_modal }