// Modules
const express = require('express');
const path = require('path');// module path so that we don't use Absolute Path for rendering html
const http = require('http');
const app = express();
const logger = require('morgan') //logger middleware

const dotenv = require('dotenv') //to hide tokens
dotenv.config(); // reads '.env' and puts values into process.env

// ---
const port = process.env.PORT || 2000; //Render chooses the port itself

const clientPath = path.resolve(__dirname,"..","frontend","dist");


//logging middleware
app.use(logger("short"));
// statics from public folder. It will be replaced by React folders

//health check address
app.get('/api/health', function(req, res){
   res.json({status: 'ok'});
});

app.use(express.static(clientPath));

app.use(function(req,res){
    res.statusCode = 404;
    res.end("Can't find that");
});

if(require.main === module){
    http.createServer(app).listen(port); // app returns reqHandler function so it can be used with http.createServer
    console.log("Server is ON");
}

module.exports = app;