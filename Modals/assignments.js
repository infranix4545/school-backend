const client = require('../db_config');
const { DataTypes } = require('sequelize');
const id_object = require('./id_object');

const assignments_modal = {
    class_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    section_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    subject_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    assigned_date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    assigned_by: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    submission_date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    documents: {
        type: DataTypes.STRING(2000),
        defaultValue: '-',
    },
    description: {
        type: DataTypes.STRING(2000),
        defaultValue: '-',
    },
    min_marks: {
        type: DataTypes.DOUBLE,
        defaultValue: 0
    },
    max_marks: {
        type: DataTypes.DOUBLE,
        defaultValue: 0
    },
}

const assignments = client.define('assignments', assignments_modal)

module.exports = { assignments, assignments_modal }