//use a separate test key
process.env.DIARY_ENCRYPTION_KEY = 'a'.repeat(64);

const { encrypt, decrypt } = require('../src/crypto/crypto');
const { hashPassword, verifyPassword } = require('../src/security/password');

describe('Security behavior tests',() => {

    //1.encrypted text -> decrypted
    test('encrypted text returns the original text after decryption', () => {
        const originalText = 'This is my private diary entry';

        const encryptedText = encrypt(originalText);
        const decryptedText = decrypt(encryptedText);

        expect(decryptedText).toBe(originalText);
    });

});