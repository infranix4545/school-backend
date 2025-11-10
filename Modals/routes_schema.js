const { DataTypes } = require("sequelize");
const client = require("../db_config");

const routes_modal = {
    vehicle_id:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    pickup_id:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    two_way_fare:{
        type:DataTypes.INTEGER,
        defaultValue:0
    },
    one_way_fare:{
        type:DataTypes.INTEGER,
        defaultValue:0
    },
    deleted:{
        type:DataTypes.BOOLEAN,
        defaultValue:false
    },
    session: {
        type: DataTypes.STRING,
        defaultValue: 0
    },
}

const routes_schema = client.define('routes_table',routes_modal);

module.exports={
    routes_modal,
    routes_schema
}