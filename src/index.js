// Modules
const express = require('express');
const path = require('path');// module path so that we don't use Absolute Path for rendering html
const http = require('http');
const app = express();
const logger = require('morgan') //logger middleware

const dns =require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']) //Windows/router can't reach mongodb+srv, that's why I had to use Google/Cloudfare connection

const dotenv = require('dotenv') //to hide tokens
dotenv.config({
    path: path.resolve(__dirname, '..','.env')
}); // reads '.env' and puts values into process.env

const connectDB = require('./db'); //exporting file db.js
const cookieParser = require('cookie-parser'); //to read Cookies

const authRoutes = require('./routes/auth');
const diaryRoutes = require('./routes/diary');
const profileRoutes = require('./routes/profile');
const badgeRoutes = require('./routes/badges');

// ------------------
const port = process.env.PORT || 2000; //Render chooses the port itself

const clientPath = path.resolve(__dirname,"..","frontend","dist");


//1. logging middleware
app.use(logger("short"));

//2. health check address
app.get('/api/health', function(req, res){
   res.json({status: 'ok'});
});

//show the app version in every response
app.use(function(req, res, next){
    res.setHeader('X-App-Version', (process.env.APP_VERSION || 'dev').slice(0, 7));
    next();
});
//3. to be able to read JSON
app.use(express.json());
app.use(cookieParser());

// routes: auth, diary, profile, badges
app.use('/api/auth', authRoutes);
app.use('/api/diary', diaryRoutes);
app.use('/api/profile',profileRoutes);
app.use('/api/badges',badgeRoutes);

//React files
app.use(express.static(clientPath));

//React pages
app.get('/{*any}',(req,res)=>{
    res.sendFile(path.join(clientPath,'index.html'))
})

//Nonexistant route
app.use(function(req,res){
    res.statusCode = 404;
    res.end("Can't find that");
});

if(require.main === module){    // .then() because connecting a db is an async process, we don't want the server to load before the DB

    connectDB().then(()=>{
        http.createServer(app).listen(port); // app returns reqHandler function so it can be used with http.createServer
        console.log("Server is ON");
    });

}

module.exports = app;