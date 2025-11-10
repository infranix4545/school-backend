const { DataTypes } = require("sequelize");
const client = require("../db_config");

const system_access_roles_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: true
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
};

const system_access_role_schema = client.define("system_access_roles", system_access_roles_modal);

module.exports = { system_access_role_schema, system_access_roles_modal };
