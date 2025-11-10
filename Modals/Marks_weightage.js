const client = require('../db_config');
const { DataTypes } = require('sequelize');
const marks_weightage_modal = {
    weightage: {
        type: DataTypes.NUMBER,
        allowNull: false
    },
    exams: {
        type: DataTypes.STRING,
        allowNull: false
    },
    session_year: {
        type: DataTypes.STRING,
        allowNull: false
    }
}
const marks_weightage_schema = client.define('marks_weightage_table', marks_weightage_modal)
module.exports = { marks_weightage_schema, marks_weightage_modal }