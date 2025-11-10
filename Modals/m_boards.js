const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const m_boards_modal = {
    board_name: {
        type: DataTypes.STRING,
        defaultValue: "-"
    },
    has_classes:{
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    has_subjects:{
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const m_boards_table = client.define('m_boards', m_boards_modal)
module.exports = { m_boards_modal, m_boards_table };