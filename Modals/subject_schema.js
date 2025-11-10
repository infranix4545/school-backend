const client = require('../db_config');
const { DataTypes } = require('sequelize');

const subject_modal = {
    class_id: {
        type: DataTypes.STRING,
        allowNull: false
    },
    subject: {
        type: DataTypes.STRING,
        allowNull: false
    },
    subject_code: {
        type: DataTypes.STRING,
        allowNull: false
    },
    is_paid: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    price: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    status: {
        type: DataTypes.INTEGER,
        defaultValue: 1 //1 = active,0=inactive
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const subject_schema = client.define('subject_table', subject_modal)


module.exports = { subject_schema,subject_modal }