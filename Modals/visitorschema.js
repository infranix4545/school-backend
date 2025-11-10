const client = require('../db_config');
const { DataTypes } = require('sequelize');

const visitor_model = {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    staff_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0
    },
    visitor_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    image_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    address: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    to_meet_whom: {
        type: DataTypes.STRING,
        allowNull: false
    },
    visiting_time: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    visit_in: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    visit_out: {
        type: DataTypes.DATE,
        allowNull: true,
    }
};

const visitor = client.define('visitor', visitor_model, {
    tableName: 'visitors', // optional: explicit table name
    timestamps: true       // adds createdAt and updatedAt
});

module.exports = { visitor, visitor_model };
