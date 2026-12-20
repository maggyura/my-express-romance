const express = require('express');
const router = express.Router();
const DiaryEntry = require('../models/DiaryEntry');
const requireAuth = require('../middleware/auth');
const crypto = require('../crypto/crypto'); // to cipher and decipher text

//getting all the notes for the user
router.get('/', requireAuth, async (request, response)=>{
   const entries = await DiaryEntry.find({
       userId: request.userId
   }).sort({_id: -1}); //sort by newest

    for(const entry of entries){
        entry.text = crypto.decrypt(entry.text); //decrypted text
    }
    response.json(entries);
});

//adding a new note
router.post('/', requireAuth, async (request, response)=>{
    const mood = request.body.mood;
    const text = request.body.text;

    if(!mood || !text){
        return response.status(400).json({
            error: "Fill in mood and text"
        });
    }

    try{
        //creating into the database
        const entry = await DiaryEntry.create({
            userId: request.userId,
            date: new Date().toISOString().slice(0,10),
            mood: mood,
            text: crypto.encrypt(text) //encrypted text
        });

        entry.text = text;
        response.status(201).json(entry);
    } catch(error){
        //mood not from the list
        return response.status(400).json({
            error: "Wrong mood"
        });
    }
});

module.exports = router;