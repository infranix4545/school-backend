const { DataTypes } = require("sequelize");
const client = require("../db_config");

const parent_feedback_modal = {
    name: {
        type: DataTypes.STRING,
        defaultValue: ''
    },
    img: {
        type: DataTypes.STRING,
        defaultValue:''
    },
    feedback: {
        type: DataTypes.STRING,
        defaultValue:''
    },
    status:{
        type:DataTypes.INTEGER,
        defaultValue:1,
    }
}

const parent_feedback_master = client.define('parent_feedback', parent_feedback_modal);

module.exports = {
    parent_feedback_master,
    parent_feedback_modal
}