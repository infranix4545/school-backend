const client = require('../db_config');
const { DataTypes } = require('sequelize');

const student_modal = {
    st_id: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    form_no: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    scholar_no: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    student_type: {
        type: DataTypes.INTEGER,  //1=new,2=old
        defaultValue: 0
    },
    name: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    password: {
        type: DataTypes.STRING,
        defaultValue: ""
    },
    temp_password: {
        type: DataTypes.STRING,
        defaultValue: ""
    },
    gender: {
        type: DataTypes.INTEGER,
        defaultValue: 0 //1=male,2=female,3= other
    },
    doa: {
        type: DataTypes.DATEONLY,
        defaultValue: new Date()
    },
    dob: {
        type: DataTypes.DATEONLY,
        defaultValue: new Date()
    },
    blood_group: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    nationality: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    religion: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    category: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    adhaar: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    prev_school: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    prev_class: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    local_address: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    permanent_address: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    local_state: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    local_city: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    permanent_state: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    permanent_city: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    // phone: {
    //     type: DataTypes.INTEGER,
    //     defaultValue: 0
    // },
    profile_pic: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    father_name: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    father_proff: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    father_qual: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    father_phone: {
        type: DataTypes.BIGINT,
        defaultValue: 0
    },
    father_email: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    mother_name: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    mother_proff: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    mother_qual: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    mother_phone: {
        type: DataTypes.BIGINT,
        defaultValue: 0
    },
    mother_email: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    guardian_name: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    guardian_email: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    guardian_phone: {
        type: DataTypes.BIGINT,
        defaultValue: 0
    },
    guardian_relation: {
        type: DataTypes.STRING,
        defaultValue: '-'
    },
    primary_contact: {
        type: DataTypes.INTEGER,
        enum: [1, 2, 3], //1=father,2=mother,3=guardian
        defaultValue: 1
    },
    house: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    device_token: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    fcm_id: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    status: {
        type: DataTypes.INTEGER,
        enum: [1, 2], //1=active,2=disabled
        defaultValue: 1,
    
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    pen: {
        type: DataTypes.STRING,
        defaultValue: ''
    }
};

const student_schema = client.define('students', student_modal)

module.exports = { student_schema, student_modal };