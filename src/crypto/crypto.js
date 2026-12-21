const crypto = require('crypto');
const algorithm = 'aes-256-gcm';

//get encryption key from .env
const key = Buffer.from(process.env.DIARY_ENCRYPTION_KEY,'hex');

//encrypt text
function encrypt(text){
    const iv = crypto.randomBytes(12);

    const cipher = crypto.createCipheriv(algorithm, key, iv);

    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted+= cipher.final('hex');

    const authTag = cipher.getAuthTag().toString('hex');

    return `${iv.toString('hex')}:${authTag}:${encrypted}`;
}

//decrypt text
function decrypt(text){
    const [iv, authTag, encrypted] = text.split(':');

    const decipher = crypto.createDecipheriv(
        algorithm,
        key,
        Buffer.from(iv, 'hex')
    );

    decipher.setAuthTag(Buffer.from(authTag, 'hex'));

    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted+= decipher.final('utf8');

    return decrypted;
}

module.exports = { encrypt, decrypt };