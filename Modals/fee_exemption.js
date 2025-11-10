const { DataTypes } = require('sequelize');
const client = require('../db_config');

const fee_exemption_modal = {
    reg_no: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    promotion_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    fee_header_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    exemption: {
        type: DataTypes.NUMBER,
        defaultValue: 0
    },
    exempted_by: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    session: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const fee_exemption = client.define('fee_exemption', fee_exemption_modal)


module.exports = { fee_exemption, fee_exemption_modal }