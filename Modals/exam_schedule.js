const client = require('../db_config');
const { DataTypes } = require('sequelize');
const id_object = require('./id_object');

const exam_schedule_modal = {
    class_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    exam_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    subject_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    date_of_exam: {
        type: DataTypes.DATEONLY
    },
    starting_time_of_exam: {
        type: DataTypes.STRING,
    },
    ending_time_of_exam: {
        type: DataTypes.STRING,
    },
    min_marks: {
        type: DataTypes.DOUBLE,
        defaultValue: 0
    },
    max_marks: {
        type: DataTypes.DOUBLE,
        defaultValue: 0
    },
    marks_entered: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    allow_same_day: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    
}

const exam_schedule = client.define('exam_schedule', exam_schedule_modal)

module.exports = { exam_schedule, exam_schedule_modal }