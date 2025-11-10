const { DataTypes } = require("sequelize");
const client = require("../db_config");

const st_notification_modal = {
    notification_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    p_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
}

const st_notifications = client.define('st_notifications', st_notification_modal);

module.exports = {
    st_notification_modal,
    st_notifications
}