const { Sequelize } = require("sequelize");
// const mongoose = require("mongoose");

const connection = (database) => {
    return new Sequelize(
        database,
        'infranix',
        'Infra@123@',
        // 'dude',
        // 'supersecret',
        {
            host: 'localhost',
            dialect: 'postgres'
        }
    );
}


const mongo_connection = (database) => {
    //// mongoose.connect("mongodb://localhost:27017/duffy_boxing", { useNewUrlParser: true, useUnifiedTopology: true });
    // mongoose.connect("mongodb+srv://amit545:raone545@cluster0.ghokqod.mongodb.net/test",{useNewUrlParser: true,useUnifiedTopology:true})
    // const db = mongoose.connection;
    // db.on('error', (err) => {
    //     console.log(err);
    // })
    // db.once('open', () => {
    //     console.log("Connection Established");
    // })
    // return db
}


module.exports = connection;