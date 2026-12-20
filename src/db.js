const mongo = require('mongoose');

//singleton pattern - one connection for the whole app,our free Atlas plan wouldn't manage more connections from every endpoint
let connection = null;

async function connectDB(){
    if(connection) {
        return connection; //if it already exists, return it
    }
    connection = await mongo.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected!");
    return connection;
}

module.exports = connectDB;