const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_prospectus_Modal = {
    classes: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    class_names: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    price: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    session_year: {
        type: DataTypes.STRING,
        defaultValue: ''
    }
}

const m_prospectus_schema = client.define('m_prospectus', m_prospectus_Modal)


module.exports = { m_prospectus_schema, m_prospectus_Modal }