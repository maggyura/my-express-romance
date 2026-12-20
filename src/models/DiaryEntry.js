const mongo = require('mongoose');

const diaryEntrySchema = new mongo.Schema({
    //whose note it is
    userId: {
        type: String,
        required: true
    },
    //Entry date
    date: {
        type: String,
        required: true
    },
    //mood tag for the note
    mood: {
        type: String,
        enum: ['joy','sadness','indifference','anxiety','anger','calm'],
        required: true
    },
    //text contents
    text: {
        type: String,
        required: true
    }
})

module.exports = mongo.model('DiaryEntry', diaryEntrySchema);