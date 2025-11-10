const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_fee_installments_months_modal = {
    fee_installments_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    month: {
        type: DataTypes.STRING,
        allowNull: false
    }
}

const m_fee_installments_months_schema = client.define('m_fee_installments_months', m_fee_installments_months_modal);

module.exports = {m_fee_installments_months_schema,m_fee_installments_months_modal};