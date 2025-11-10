const client = require('../db_config');
const { DataTypes } = require('sequelize');

const users_access_role_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    menu_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    permissions: {
        type: DataTypes.STRING,
        allowNull: true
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

const users_access_role_schema = client.define('users_access_role', users_access_role_modal)


module.exports = { users_access_role_schema, users_access_role_modal }