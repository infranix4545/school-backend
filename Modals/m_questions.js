const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_question_Modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    question_text: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    question_img: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    ans_img: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    complexity: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    class_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    topic_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    solution_text: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    }
};

const m_question_schema = client.define('m_questions', m_question_Modal);

module.exports = { m_question_schema, m_question_Modal };
