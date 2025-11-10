const client = require('../db_config');
const { DataTypes } = require('sequelize');
const id_object = require('./id_object');

const my_fav_media_modal = {
    media_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    reg_no: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}

const my_fav_media = client.define('my_fav_media', my_fav_media_modal)

module.exports = { my_fav_media, my_fav_media_modal }