const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const m_classes_modal = {
    class_name: {
        type: DataTypes.STRING,
        defaultValue: "-"
    },
    class_serial: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
    board_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const m_classes_table = client.define('m_classes', m_classes_modal)
module.exports = { m_classes_modal, m_classes_table };