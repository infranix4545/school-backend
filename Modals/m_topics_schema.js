const client = require('../db_config');
const { DataTypes } = require('sequelize');

const m_topics_modal = {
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

const m_topics_schema = client.define('m_topics_table', m_topics_modal)


module.exports = { m_topics_schema, m_topics_modal }