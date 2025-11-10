const client = require('../db_config');
const { DataTypes } = require('sequelize');

const m_chapters_modal = {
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
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const m_chapters_schema = client.define('m_chapters_table', m_chapters_modal)


module.exports = { m_chapters_schema, m_chapters_modal }