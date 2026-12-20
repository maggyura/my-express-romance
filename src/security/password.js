// TODO: Narmina will replace it  with real password hashing

async function hashPassword(password){
    return password;
}

async function verifyPassword(password, hash){
    return password === hash;
}

module.exports = {hashPassword,verifyPassword};