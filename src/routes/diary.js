const express = require('express');
const mongo = require('mongoose');//added for deleting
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

//editing an existing note
router.put('/:id', requireAuth, async (request, response)=>{
    const mood = request.body.mood;
    const text = request.body.text;

    try{
        //getting note id
        const entry = await DiaryEntry.findOne({
            _id: request.params.id,
            userId: request.userId
        });

        if(!entry){
            return response.status(404).json({
                error: "Note not found" //either note was deleted or you're trying to read someone's notes
            });
        }
        //change only what was sent
        if(mood){
            entry.mood = mood;
        }
        if(text){
            entry.text = crypto.encrypt(text); //save encrypted
        }

        //save to the database
        await entry.save();

        //sending back normal text
        entry.text = crypto.decrypt(entry.text);
        response.json(entry);
    } catch(error){
        return response.status(400).json({
            error: "Wrong mood or id"
        });
    }


});

//deleting a note
router.delete('/:id',requireAuth,async (request, response)=>{
    if(!mongo.isValidObjectId(request.params.id)){
        return response.status(400).json({
            error: "Wrong id"
        });
    }

    const result = await DiaryEntry.deleteOne({
        _id: request.params.id,
        userId: request.userId
    });
    // if nothing was deleted, then such note does not exist
    if(result.deletedCount === 0){
        return response.status(404).json({
            error: "Note not found"
        });
    }

    response.status(200).json({
        message: "Note deleted"
    });
});

module.exports = router;