const mongo = require('mongoose');

// blueprint object for User
const userSchema = new mongo.Schema({
    username: {
        type: String,
        required: true,
        unique: true //username should be unique
    },
    passwordHash: {
        type: String,
        required: true
    },
    avatar: { //TODO: types of parts of avatar (hair, eyes, etc..)
      type: Object,
      default: null //null - not created yet, for new accounts
    },
    badges: [String],
    createdAt: {type: Date, default: Date.now}
})

module.exports = mongo.model('User', userSchema);