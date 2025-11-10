const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const m_school_classes_modal = {
    m_class_id:{
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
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
    fee_profile:{
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    fee_installment:{
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    session_year:{
        type: DataTypes.STRING,
        defaultValue: ""
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

module.exports = { m_school_classes_modal };