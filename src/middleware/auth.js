const jwt = require('jsonwebtoken');

function requireAuth(request, response, next){
    const token = request.cookies.token;

    if(!token){
        return response.status(401).json({
            //if there is no Cookie
            error: "Not logged in"
        });

        // check the token and get userId from it
        //try catch is to check if cookie is not good(spoiled etc..)
        try{
            const data = jwt.verify(token, process.env.JWT_SECRET);
            request.userId = data.userId;
            next();
        } catch(error){
            return response.status(401).sjson({
                error: "Not logged in"
            });
        }

    }
}

module.exports = requireAuth;