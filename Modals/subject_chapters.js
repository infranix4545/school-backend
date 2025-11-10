const client = require('../db_config');
const { DataTypes } = require('sequelize');

const subject_chapters_modal = {
    class_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    subject_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    chapter_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    chapter_img: {
        type: DataTypes.STRING,
        defaultValue: 'dummy.png'
    },
    status: {
        type: DataTypes.INTEGER,
        defaultValue: 1 //1 = active,0=inactive
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const subject_chapters_schema = client.define('subject_chapters_table', subject_chapters_modal)


module.exports = { subject_chapters_schema, subject_chapters_modal }