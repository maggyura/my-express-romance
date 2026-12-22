const express = require('express');
const router = express.Router();
const User = require('../models/User');
const requireAuth = require('../middleware/auth');

//save a badge after the result of the test
router.post('/', requireAuth, async (request, response)=>{
   const badge= request.body.badge;

   if(!badge){
      return response.status(400).json({
         error:"No badge"
      });
   }

   const user = await User.findById(request.userId);

   //add the badge if only the user doesn't have it yet
   if(!user.badges.includes(badge)){
      user.badges.push(badge);
      await user.save();
   }
   response.json({
      badges: user.badges
   });
});

module.exports = router;