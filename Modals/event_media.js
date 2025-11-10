const client = require('../db_config');
const { DataTypes } = require('sequelize');
const id_object = require('./id_object');

const event_media_modal = {
    event_id: {
        type: DataTypes.INTEGER,
        allowNUll: false
    },
    media_name: {
        type: DataTypes.STRING,
        allowNUll: false
    },
    media_type: {
        type: DataTypes.INTEGER, //1=photo,2=video
        allowNUll: false
    }
}

const event_media = client.define('event_media', event_media_modal)

module.exports = { event_media, event_media_modal }