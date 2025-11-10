const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_fee_months_modal = {
    fee_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    month: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}

const m_fee_months_schema = client.define('m_fee_months', m_fee_months_modal);

module.exports = {m_fee_months_schema,m_fee_months_modal};