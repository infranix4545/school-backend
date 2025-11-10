const client = require('../db_config');
const { DataTypes } = require('sequelize');

const m_school_subject_modal = {
    subject_id: {
        type: DataTypes.INTEGER,
        allowNull: false  //-1 = created by school
    },
    class_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    subject: {
        type: DataTypes.STRING,
        allowNull: false
    },
    subject_code: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    is_paid: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    price: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

// const m_school_subject_schema = client.define('m_subject_table', m_school_subject_modal)


module.exports = { m_school_subject_modal }