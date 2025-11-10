const client = require('../db_config');
const { DataTypes } = require('sequelize');

const chapter_topics_modal = {
    chapter_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    topic: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        defaultValue: '-'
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

const chapter_topics_schema = client.define('chapter_topics_table', chapter_topics_modal)


module.exports = { chapter_topics_schema, chapter_topics_modal }