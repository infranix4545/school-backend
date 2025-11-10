const { DataTypes } = require('sequelize');
const client = require('../db_config');

const section_Modal = {
    class_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    section: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.INTEGER,
        enum: [1, 2],
        defaultValue: 1 //1 = active,2=inactive
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const class_sections_schema = client.define('class_sections_table', section_Modal)


module.exports = { class_sections_schema, section_Modal }