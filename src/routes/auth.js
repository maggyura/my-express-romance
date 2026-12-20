
const express = require('express');
const User = require('../models/User');
const passwordTools = require('../security/password');

const router = express.Router();
const dotenv = require('dotenv');

const jwt = require('jsonwebtoken'); // to check legitimacy of user tokens with JWT_SECRET in .env
// register
router.post('/register',async (request, response)=>{
    const username = request.body.username;
    const password = request.body.password;

    // 1)if username or password is empty return error
    if (!username || !password){
        return response.status(400).json({
            error: "Fill in both username and password"
        });
    }
    //2)if username is taken, return error
    const exists = await User.findOne({
        username: username
    });
    if(exists){
        return response.status(409).json({
            error: "Username already taken"})
    }
    //3)If it's not, create the user in db
    const hash = await passwordTools.hashPassword(password);
    const user = await User.create({
        username: username,
        passwordHash: hash,
        badges: []
    })
    //4)answer to creation
    response.status(201).json({
        id: user._id,
        username: user.username
    });

})

//login
router.post('/login',async (request, response)=>{
    const username = request.body.username;
    const password = request.body.password;

    if (!username || !password){
        return response.status(400).json({
            error: "Fill in both username and password"
        });
    }
    const user = await User.findOne({
       username: username
    });
    //user not found
    if (!user){
        return response.status(401).json({
            error: "The username and password don't match"
        });
    }
    const correct = await passwordTools.verifyPassword(password, user.passwordHash);
    if(!correct){
        return response.status(401).json({
            error: "The username and password don't match"
        });
    }

    const token = jwt.sign(
        {userId: user._id},
        process.env.JWT_SECRET,
        {expiresIn: '7d'});
    // signature .cookie('name', token, {security settings})
    response.cookie('token',token,{httpOnly: true, sameSite:'lax'});


    response.status(200).json({
        id: user._id,
        username: user.username
    });

})

//logout
router.post('/logout',(request, response)=>{
    response.clearCookie('token'); //If you logout, browser does not need to remember you anymore
    response.json({message:"Logged out"});
})

module.exports = router;