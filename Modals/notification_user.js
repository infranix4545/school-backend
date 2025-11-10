const { DataTypes } = require("sequelize");
const client = require("../db_config");

const notification_user_modal = {
    user_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    noti_id: {
        type: DataTypes.INTEGER,
        defaultValue: 1 //1=user,2=all
    }
}

const notification_user = client.define('notification_user', notification_user_modal);

module.exports = {
    notification_user_modal,
    notification_user
}