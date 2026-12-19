const express = require('express');
const ProfileRouter = express.Router();
const { userAuth } = require('../middlewares/auth.js');     

ProfileRouter.get("/profile", userAuth, async (req, res) => {
    try{
       const user = await req.user;
       res.send(user);
    }catch(err){
        res.status(400).send("please login again..",err.message);
    };
});

module.exports = ProfileRouter;