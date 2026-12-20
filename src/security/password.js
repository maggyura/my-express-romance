// TODO: Narmina will replace it  with real password hashing

const crypto = require('crypto');
const { promisify } = require('util');
const scrypt = promisify(crypto.scrypt);

//create secure password hash
async function hashPassword(password){
    const salt = crypto.randomBytes(16).toString('hex');
    
    const hash = await scrypt(password, salt, 64);

    return `${salt}:${hash.toString('hex')}`;
}

async function verifyPassword(password, storedHash){//checking if password is correct
    const [salt,originalHash] = storedHash.split(':');

    const hash = await scrypt(password,salt,64);
    return crypto.timingSafeEqual(Buffer.from(originalHash,'hex'),hash);

}

module.exports = {hashPassword,verifyPassword};