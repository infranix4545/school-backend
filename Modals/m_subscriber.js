const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_subscriber_modal = {
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        defaultValue: ''
    },
    status: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    }
}

const m_subscriber = client.define('m_subscriber', m_subscriber_modal)


module.exports = { m_subscriber, m_subscriber_modal }