const { DataTypes } = require('sequelize');
const client = require('../db_config');

const student_subject_modal = {    
    promotion_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    subject_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    exemption: {
        type: DataTypes.NUMBER,
        defaultValue: 0
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    charge: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0,
    },
    subject_name: {
        type: DataTypes.STRING,
        defaultValue: ""
    },
    session: {
        type: DataTypes.STRING,
        defaultValue: ""
    }
}

const student_subject_transactions = client.define('student_subjects', student_subject_modal)


module.exports = { student_subject_transactions, student_subject_modal }