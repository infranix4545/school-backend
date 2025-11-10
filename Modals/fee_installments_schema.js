const { DataTypes } = require('sequelize');
const client = require('../db_config');

const fee_installments_modal = {
    class_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    class_name: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    installment_no: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    installment_months: {
        type: DataTypes.STRING,
        allowNull: false
    },
    deposit_month: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    session: {
        type: DataTypes.STRING,
        allowNull: false
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const fee_installments = client.define('fee_installment', fee_installments_modal)


module.exports = { fee_installments, fee_installments_modal }