const client = require('../db_config');
const { DataTypes } = require('sequelize');

const school_sessions_modal = {
    session_year: {
        type: DataTypes.STRING,
        defaultValue: '',
    },
    session_from: {
        type: DataTypes.INTEGER,
        defaultValue: null
    },
    session_to: {
        type: DataTypes.INTEGER,
        defaultValue: null
    },
}

const school_sessions = client.define('school_sessions', school_sessions_modal)

module.exports = { school_sessions, school_sessions_modal }