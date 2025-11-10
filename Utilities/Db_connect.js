const { Sequelize } = require("sequelize");

const connectionMap = new Map();
const db_connect = (db_name) => {
    if (!connectionMap.has(db_name)) {
        var client = new Sequelize(
            db_name,
            // 'dude',
            // 'supersecret',
            'infranix',
            'Infra@123@',
            {
                host: '35.159.9.64',
                dialect: 'postgres'
            });

        client.authenticate().then(() => {
            console.log("Success!");
        }).catch((err) => {
            console.log(err);
        });

        connectionMap.set(db_name, client);
    }

    return connectionMap.get(db_name);
}


module.exports = db_connect;
