const client = require('../db_config');
const { DataTypes } = require('sequelize');

const user_exam_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    subject_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    chapter_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    coupon_code: {
        type: DataTypes.INTEGER,
        allowNull: true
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

const user_exam_schema = client.define('user_exams', user_exam_modal)


module.exports = { user_exam_schema, user_exam_modal }