const client = require('../db_config');
const { DataTypes } = require('sequelize');

const teacher_subjects_modal = {
    class_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    section_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    teacher_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    subject_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    class_teacher:{
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const teacher_subjects_schema = client.define('teacher_subjects', teacher_subjects_modal)


module.exports = { teacher_subjects_schema, teacher_subjects_modal }