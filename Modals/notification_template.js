const { DataTypes } = require("sequelize");
const client = require("../db_config");

const notification_template_modal = {
    title: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    status: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    to_whom: {
        type: DataTypes.INTEGER,
        defaultValue: 1 //1=student,2=staff
    }
}

const notification_template = client.define('notification_template', notification_template_modal);

module.exports = {
    notification_template_modal,
    notification_template
}