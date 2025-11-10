const client = require('../db_config');
const { DataTypes } = require('sequelize');

const student_marks_modal = {
    promotion_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    exam_schedule_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    subject_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    obtained_marks: {
        type: DataTypes.NUMBER,
        defaultValue: 0
    },
    absent: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    session: {
        type: DataTypes.STRING,
    }
};

const student_marks_schema = client.define('student_marks', student_marks_modal)

module.exports = { student_marks_schema, student_marks_modal };