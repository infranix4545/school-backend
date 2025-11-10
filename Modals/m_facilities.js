const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_facilities_modal = {
    title: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    description: {
        type: DataTypes.STRING(2000),
        defaultValue: ''
    },
    facility_icon: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    facility_img: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    status: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    }
}

const m_facilities = client.define('m_facilities', m_facilities_modal)


module.exports = { m_facilities, m_facilities_modal }