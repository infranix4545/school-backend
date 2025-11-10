const client = require('../db_config');
const { DataTypes } = require('sequelize');
const id_object = require('./id_object');

const st_leaves_modal = {
    p_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    reg_no: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    leave_from: {
        type: DataTypes.DATE,
        allowNull: false
    },
    leave_to: {
        type: DataTypes.DATE,
        allowNull: false
    },
    leave_purpose: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING(),
        defaultValue: '-'
    },
    status: {
        type: DataTypes.INTEGER,
        defaultValue: 0 //0=pending,1=accepted,2=rejected
    },
    session: {
        type: DataTypes.STRING,
    },
}

const st_leaves = client.define('st_leaves', st_leaves_modal)

module.exports = { st_leaves, st_leaves_modal }