const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_school_prefix_modal = {
    prefix: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    starts_with: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    digit_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    type: {
        type: DataTypes.STRING,
        defaultValue: ''
    }
}

const m_school_prefix_schema = client.define('m_school_prefix', m_school_prefix_modal)


module.exports = { m_school_prefix_schema, m_school_prefix_modal }