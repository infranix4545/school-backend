const client = require('../db_config');
const { DataTypes } = require('sequelize');

const staff_documents_modal = {
    staff_id: {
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

const staff_documents_schema = client.define('staff_documents', staff_documents_modal)

module.exports = { staff_documents_schema, staff_documents_modal };