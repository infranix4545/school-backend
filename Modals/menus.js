const client = require('../db_config');
const { DataTypes } = require('sequelize');

const menus_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    parent_id: {
        type: DataTypes.INTEGER,
        // allowNull: true,
        defaultValue: 0
    },
    menu_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    permissions: {
        type: DataTypes.STRING,
        allowNull: true
    },
    path: {
        type: DataTypes.STRING,
        allowNull: true
    },
    icon: {
        type: DataTypes.STRING,
        allowNull: true
    },
    // menu_id: {
    //     type: DataTypes.INTEGER,
    //     allowNull: true
    // },
    parent_sequence: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    sequence: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    status: {
        type: DataTypes.BOOLEAN,
        default: true,
    },
    is_visible: {
        type: DataTypes.BOOLEAN,
        default: true,
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: new Date()
    }
}

const menus_modal_schema = client.define('menus', menus_modal)


module.exports = { menus_modal_schema, menus_modal }