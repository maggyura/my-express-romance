// Modules
const express = require('express');
const path = require('path');// module path so that we don't use Absolute Path for rendering html
const http = require('http');
const app = express();
const logger = require('morgan') //logger middleware
// ---
const port = 2000;

const clientPath = path.resolve(__dirname,"..","frontend","dist"); //React built files


//logging middleware
app.use(logger("short"));
// statics from public folder. It will be replaced by React folders

/*app.use(express.json());

app.post("/api/register",function(req,res){

    const {email, password} = req.body;

    if(!email || !password || password.length < 8){
        return res.status(400).json({
            error: "Email and password from 8 symbols are necessary."
        });
    }
    res.json({
        message: "Account created"
    });
})
*/
app.use(express.static(clientPath));
// why tests fail?
app.use(function(req,res){
    res.statusCode = 404;
    res.end("Can't find that");
});

if(require.main === module){
    http.createServer(app).listen(port); // app returns reqHandler function so it can be used with http.createServer
}

module.exports = app;