const jwt= require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
    try {
        const {token}= req.cookies;
        if(!token){
            return res.status(401).send("Token is not valid");
        };
        const decodedobj = await jwt.verify(token, "Devtender@33&8");
        const {userId} = decodedobj;
        
        const user = await User.findById(userId);
        if(!user) {
            return res.status(401).send("User does not exist");
        }
        req.user = user;   
        next();
    } catch (error) {
        return res.status(401).send(error.message);
    }
};
module.exports = {userAuth};