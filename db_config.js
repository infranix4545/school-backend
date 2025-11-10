const { Sequelize } = require("sequelize");
const db_conn_name = require("./Utilities/DB_Name");

var client = new Sequelize(
    db_conn_name,
    'infranix',
    'Infra@123@',
    {
        host: '35.159.9.64',
        dialect: 'postgres'
       
    });
    
client.authenticate().then(() => {
console.log("Success!");
}).catch((err) => {
    console.log("error",err);
});

module.exports = client;
