const express = require('express');
const { userAuth } = require('../middlewares/auth.js'); 
const requestRouter = express.Router();

requestRouter.post("/sendRequestConnection", userAuth, async (req, res) => {
    const user= req.user;
    console.log("send a connection Request"),
    res.send(user.firstName +"sent the connection Request..");
});
module.exports= requestRouter;