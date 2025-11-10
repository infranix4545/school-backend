const { DataTypes } = require('sequelize');
const client = require('../db_config');

const prospectus_followup_Modal = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    prosp_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    follow_up_date: {
        type: DataTypes.DATE,
        defaultValue: 0
    },
    remark: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
}

const prospectus_followup_schema = client.define('prospectus_followups', prospectus_followup_Modal)
module.exports = { prospectus_followup_schema, prospectus_followup_Modal }