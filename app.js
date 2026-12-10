const express = require('express');
const connectDB= require('./config/database.js');
const app = express();
const User = require('./models/user.js');

app.use(express.json());
app.post("/signup", async (req, res) => {
    const user = new User(req.body);
        try{
            await user.save();
            res.send("User created successfully");
        }catch(err){
            console.log(err);
            res.status(400).send("Error creating user");
        }
});
            
//get user details
app.get("/user", async (req, res) => {
    const useremail = req.body.email;

       try{
        console.log("user email:", useremail);
         const user = await User.find({ email: useremail });
         if(!user){  
             res.status(400).send("User does not exist");
         }else{
             res.send(user);
         }
    }catch(err){
        res.status(400).send("Error creating user");
    }
  });

//delete user
app.delete("/user", async (req, res) => {
    const userId = req.body.userId;
    try{
         const user = await User.findOneAndDelete({ _id: userId });  
         res.send("User deleted successfully");
    }catch(err){
        res.status(400).send("Error deleting user");
    }
});

//update user details
app.patch("/user", async (req, res) => {
    const userId = req.body.userId;
    const data = req.body;
    try{
        const user = await User.findByIdAndUpdate({ _id: userId }, data, { new: true });
        console.log("Updated user:", user);
        res.send("User updated successfully");
    }catch(err){
        res.status(400).send("Error updating user");
    }
});

connectDB().
then(() => {
    console.log("MongoDB connected successfully");

app.listen(5533, () => {
    console.log('Server is running on port 5533....');
});
})
.catch((err) => {
    console.log("MongoDB connection failed", err);
});
// app.all("/test/777",(req, res,next) => {
//     console.log("middleware executed");
//     const token= "xyz";
//     const isValid = token === "xyz";
//     if(!isValid){
//         res.status(401).send("Unauthorized");
//     }else{
//         next();
//     } 
// });
//  app.patch("/test",(req, res,) => {
//     res.send('Hello Server World!');
//  }); 
// app.get("/user",(req, res) => {
//     res.send('Hello user!');
// });

// app.delete("/",(req, res) => {
//     res.send('deleted successfully!');
// });
// app.put("/server/2",(req, res) => {
//     res.send('Hello user dashboard!');
// });
// app.put("/client",(req, res) => {
//     res.send({ firstName: "mohan", lastName: "krishna", age: 25 });
// });

 