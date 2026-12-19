const express = require('express');
const AuthRouter= express.Router();

const userAuth = require('../middlewares/auth.js');
const User = require('../models/user.js');
const bcrypt = require('bcrypt');
const {validateSignUpData}= require('../utils/validation.js')

AuthRouter.post("/signup", async (req, res) => {
    try{
    // Validate the request data
    validateSignUpData(req);
     const { firstName, lastName, email, password} = req.body;

    //encrypt the password 
    const passwordHash = await bcrypt.hash(password, 10);
    console.log("Password hash:", passwordHash);
    // Create a new user instance
    const user = new User({
        firstName,
        lastName,
        email,
        password: passwordHash
    });
            await user.save();
            res.send("User created successfully");
        }catch(err){
            res.status(400).send(err.message);
        }
});

AuthRouter.post("/login", async (req, res) => {
    const { email, password } = req.body;
    try{
        const user = await User.findOne({ email:email });
        if(!user){
            return res.status(400).send("incorrect email ");
        }
        const isPasswordvalid = await user.isvalidPassword(password);
        if(isPasswordvalid){
            const token = await user.getJwt();
            res.cookie("token", token, { expiresIn: new Date(Date.now() + 8*3600000)});
            res.send({ message: "Login successful", token });
        }else{
            res.status(400).send("Incorrect password");
        }
    }catch(err){
        res.status(400).send(err.message);
    }
});
AuthRouter.post()
AuthRouter.post("/logout",async (req,res)=>{
   res.cookie ("token" ,null ,{
   expiresIn: new Date(Date.now()) 
   });
      res.send("logout sucessful...")
});

module.exports = AuthRouter ;