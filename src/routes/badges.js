const express = require('express');
const router = express.Router();
const User = require('../models/User');
const requireAuth = require('../middleware/auth');

//save a badge after the result of the test
router.post('/', requireAuth, async (request, response)=>{
   const badge= request.body.badge;
}); //TODO: to finish!!! after API.md profile block