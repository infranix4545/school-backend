const { DataTypes } = require("sequelize");
const client = require("../db_config");

const staff_m_subjects_modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    staff_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    subject_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
}

const staff_m_subjects = client.define('staff_m_subjects', staff_m_subjects_modal, {
    timestamps: false,
});


module.exports = {
    staff_m_subjects_modal,
    staff_m_subjects
}