
const express = require('express');
const User = require('../models/User');
const passwordTools = require('../security/password');

const router = express.Router();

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

module.exports = router;