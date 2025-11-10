const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_banner_modal = {
    label_text: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    banner_img: {
        type: DataTypes.STRING,
        defaultValue: ''
    }
}

const m_banner = client.define('m_banner', m_banner_modal)


module.exports = { m_banner, m_banner_modal }