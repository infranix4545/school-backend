const { Sequelize, DataTypes } = require("sequelize");
const client = require("../db_config");

const house_modal = {
    house_name:{
        type:DataTypes.STRING,
        defaultValue:'-'
    },
    status:{
        type:DataTypes.INTEGER,
        defaultValue:0
    }
}

const house_table = client.define('house_tables', house_modal)
module.exports = { house_modal, house_table };