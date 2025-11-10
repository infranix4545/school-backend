const client = require('../db_config');
const { DataTypes } = require('sequelize');

const student_documents_modal = {
    reg_no: {
        type: DataTypes.INTEGER,
        allowNull:false
    },
    type: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    doc_file: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
};

const student_documents_schema = client.define('student_documents', student_documents_modal)

module.exports = { student_documents_schema, student_documents_modal };