const MongoClient = require('mongodb').MongoClient;

const database_query = async (database, func, req, res) => {
    // const url = 'mongodb://localhost:27017/' + database;
    // MongoClient.connect(url, function (err, client) {
    //     if (err) throw err;
    //     const db = client.db(database);
    //     if (func) {
    //         func(client, db, req, res, database);
    //     }
    // });

    const url = 'mongodb://localhost:27017/' + database;
    const client = new MongoClient(url);

    // try {
    //     await client.connect();
    //     const session = client.startSession();
        const db = client.db(database);

    //     // Start a transaction
    //     await session.startTransaction();
    await func(client,db, req, res, database);
    // await session.commitTransaction();
    // } catch (err) {
    //     // If an error occurred, abort the transaction
    //     await session.abortTransaction();
    //     throw err;
    // } finally {
    //     // Close the client
    //     await client.close();
    // }
}


module.exports = database_query;
