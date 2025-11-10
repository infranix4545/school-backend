const { DataTypes } = require('sequelize');
const client = require('../db_config');

const prospectus_Modal = {
    prosp_id: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    class_id: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    class_name: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    name: {
        type: DataTypes.STRING,
        defaultValue: 0
    },
    father_name: {
        type: DataTypes.STRING,
        defaultValue: 0
    },
    gender: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    dob: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    phone: {
        type: DataTypes.BIGINT,
        defaultValue: 0
    },
    session: {
        type: DataTypes.STRING,
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    admission_taken: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    status: {
        type: DataTypes.INTEGER,
        defaultValue: 1 //1 = Intrested , 2 = Admission Taken , 3 = Not Intrested , 4 = Not Taken
    },
    last_followup_date: {
        type: DataTypes.DATE
    }
}

const prospectus_schema = client.define('prospectus', prospectus_Modal)


module.exports = { prospectus_schema, prospectus_Modal }