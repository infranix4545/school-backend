const { DataTypes } = require('sequelize');
const client = require('../db_config');

const classModal = {
    class: {
        type: DataTypes.STRING,
        required: true
    },
    // sections: [{
    //     type: datat,
    //     required: true
    // }],
    status: {
        type: DataTypes.INTEGER,
        enum: [1, 2],
        defaultValue: 1 //1 = active,2=inactive
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}

const class_schema = client.define('class_table', classModal)


module.exports = { class_schema, classModal }