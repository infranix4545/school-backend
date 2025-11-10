const { DataTypes } = require("sequelize");
const client = require("../db_config");

const notification_master_modal = {
    title: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    to_whom: {
        type: DataTypes.INTEGER,
        defaultValue: 1 //1=student,2=staff
    },
    noti_type: {
        type: DataTypes.INTEGER,
        defaultValue: 1 //1=user,2=all
    },
    sent_by: {
        type: DataTypes.INTEGER,
        defaultValue: 1 //1=admin,2=system
    }
}

const notification_master = client.define('notification_master', notification_master_modal);

module.exports = {
    notification_master_modal,
    notification_master
}