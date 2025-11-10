const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_answer_Modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    q_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    options: {
        type: DataTypes.STRING,
        allowNull: true
    },
    is_correct: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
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

const m_answer_schema = client.define('m_answers', m_answer_Modal);


module.exports = { m_answer_schema, m_answer_Modal };
