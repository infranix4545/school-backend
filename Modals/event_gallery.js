const client = require('../db_config');
const { DataTypes } = require('sequelize');
const id_object = require('./id_object');

const event_gallery_modal = {
    title: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    event_date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    event_time: {
        type: DataTypes.TIME,
        allowNull: false
    },
    location: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    cover_photo: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    desc: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    host_name: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    status:{
        type: DataTypes.INTEGER,
        defaultValue:1
    }
}

const event_gallery = client.define('event_gallery', event_gallery_modal)

module.exports = { event_gallery, event_gallery_modal }