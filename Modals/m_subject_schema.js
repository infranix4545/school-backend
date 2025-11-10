const client = require('../db_config');
const { DataTypes } = require('sequelize');

const m_subject_modal = {
    classes: {
        type: DataTypes.STRING,
        allowNull: false
    },
    board_id: {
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
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const m_subject_schema = client.define('m_subject_table', m_subject_modal)


module.exports = { m_subject_schema, m_subject_modal }