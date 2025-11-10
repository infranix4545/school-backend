const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_locations_modal = {
    location_name: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    address: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    phone: {
        type: DataTypes.BIGINT,
        defaultValue: 0
    },
    email: {
        type: DataTypes.STRING,
        defaultValue: ''
    }
}

const m_locations = client.define('m_locations', m_locations_modal)


module.exports = { m_locations, m_locations_modal }