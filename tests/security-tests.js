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

    //2.original text is not visible in encrypted data
    test('encrypted text does not contain the original text', () => {
        const originalText = 'My secret diary entry';

        const encryptedText = encrypt(originalText);

        expect(encryptedText).not.toContain(originalText);
    });

    //3.same text produces different encrypted results
    test('same text is encrypted differently each time',() =>{
        const originalText = 'Hello world';

        const firstEncryption = encrypt(originalText);
        const secondEncryption = encrypt(originalText);

        expect(firstEncryption).not.toBe(secondEncryption);
    });

    //4.modified encrypted data can not be decrypted
    test('modified encrypted data cannot be decrypted', () => {
        const encryptedText = encrypt('Private information');
        const parts = encryptedText.split(':');

        //change one character in the encrypted content
        const firstChar = parts[2][0];
        parts[2] = (firstChar === 'a' ? 'b' : 'a') + parts[2].slice(1);

        const modifiedText = parts.join(':');

        expect(() => decrypt(modifiedText)).toThrow();
    });

    //5.password isnt stored in plain text
    test('password is not visible in its hash', async () => {
        const password = 'MySecretPassword123';

        const storedHash = await hashPassword(password);

        expect(storedHash).not.toContain(password);
    });

    //6.correct password is accepted
    test('correct password passes verification', async () => {
        const password = 'MySecretPassword123';

        const storedHash = await hashPassword(password);
        const result = await verifyPassword(password, storedHash);

        expect(result).toBe(true);
    });

    //7.incorrect password is rejected
    test('incorrect password fails verification', async () => {
        const password = 'MySecretPassword123';
        const wrongPassword = 'WrongPassword456';

        const storedHash = await hashPassword(password);
        const result = await verifyPassword(wrongPassword, storedHash);

        expect(result).toBe(false);
    }); 
});