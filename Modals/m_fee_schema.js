const { DataTypes } = require('sequelize');
const client = require('../db_config');

const m_fee_modal = {
    class_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    class_name:{
        type: DataTypes.STRING,
        defaultValue:''
    },
    fee_head: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    amount: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    session: {
        type: DataTypes.STRING,
        allowNull: false
    },
    student_type: {
        type: DataTypes.INTEGER,
        defaultValue: 0 //0=both,1=new,2=old
    },
    extra_fee: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}
const m_fee_schema = client.define('m_fee', m_fee_modal, {
    // Define options for the model
    tableName: 'm_fees', // Replace with your table name
    // Other model options...
    indexes: [
        // Define a unique constraint for the composite key
        {
            unique: true,
            fields: ['class_id', 'fee_head', 'session'], // Replace with the columns you want in the composite key
        },
    ],
})


module.exports = { m_fee_schema, m_fee_modal }