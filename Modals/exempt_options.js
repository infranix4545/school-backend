const { DataTypes } = require('sequelize');
const client = require('../db_config');

const exempt_options_modal = {
    option: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
}

const exempt_options = client.define('exempt_option', exempt_options_modal, {
    timestamps: false 
});

module.exports = { exempt_options, exempt_options_modal }