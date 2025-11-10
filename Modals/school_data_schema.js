const client = require('../db_config');
const { DataTypes } = require('sequelize');
const id_object = require('./id_object');

const school_modal = {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    website: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    board: {
        type: DataTypes.STRING,
        allowNull: false
    },
    branch_code: {
        type: DataTypes.STRING,
        allowNull: false
    },
    short_name: {
        type: DataTypes.STRING(),
        defaultValue: '-'
    },
    desc: {
        type: DataTypes.STRING(1000),
        defaultValue: "-"
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false
    },
    state: {
        type: DataTypes.STRING,
        allowNull: false
    },
    city: {
        type: DataTypes.STRING,
        allowNull: false
    },
    lat: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
    long: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
    logo_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cover_name: {
        type: DataTypes.STRING,
        defaultValue: "-"
    },
    week_off_from: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    week_off_to: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 1 // 1= active,0 = disabled
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const school_table = client.define('school_table', school_modal)

module.exports = { school_table, school_modal }