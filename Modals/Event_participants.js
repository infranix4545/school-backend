const client = require('../db_config');
const { DataTypes } = require('sequelize');
const id_object = require('./id_object');

const event_participants_modal = {
    p_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    event_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}

const event_participants = client.define('event_participants', event_participants_modal)

module.exports = { event_participants, event_participants_modal }