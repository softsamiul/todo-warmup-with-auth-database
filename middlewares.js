const jwt = require("jsonwebtoken")
const authMiddleware = (req, res, next) => {

    const token = req.headers.token;

    if(!token){
        return res.status(403).json({
            message: "User not authenticated!!!"
        })
    }

    const decoded = jwt.verify(token, "jwtSuperSecretKey");

    if(decoded){
        req.username = decoded;
        next()
    }
}

module.exports = {
    authMiddleware
}