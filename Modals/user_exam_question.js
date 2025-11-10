const client = require('../db_config');
const { DataTypes } = require('sequelize');

const user_exam_question_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    session_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    q_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    a_id: {
        type: DataTypes.INTEGER,
        allowNull: true,        
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    }
}

const user_exam_question_schema = client.define('user_exam_questions', user_exam_question_modal)


module.exports = { user_exam_question_schema, user_exam_question_modal }