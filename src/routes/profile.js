const express = require('express');
const router = express.Router();
const User = require('../models/User');
const requireAuth = require('../middleware/auth');


//profile data of the logged user
router.get('/',requireAuth, async (request, response)=>{
    const user = await User.findById(request.userId);

    if(!user){
        return response.status(404).json({
            error: "User not found"
        });
    }
    response.json({
        id: user._id,
        username: user.username,
        badges: user.badges,
        avatar: user.avatar
    })
})

//saving or creating avatar
router.put('/avatar',requireAuth, async (request, response)=>{
   const avatar = request.body.avatar;

   // getting empty avatar from frontend
   if(!avatar){
       return response.status(400).json({
           error: "No avatar"
       });
   }

   const user = await User.findById(request.userId);
   user.avatar = avatar;
   await user.save();

   response.json({
       avatar: user.avatar
   });
});

module.exports = router;