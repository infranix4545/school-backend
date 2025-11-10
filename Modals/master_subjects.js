const client = require('../db_config');
const { DataTypes } = require('sequelize');

const master_subjects_modal = {
    subject: {
        type: DataTypes.STRING,
        allowNull: false
    },
    board_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
};

const master_subjects_schema = client.define('master_subjects', master_subjects_modal, {
    timestamps: false
});

module.exports = { master_subjects_schema, master_subjects_modal };
