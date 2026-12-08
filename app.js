const express = require('express');
const connectDB= require('./config/database.js');
const app = express();
const User = require('./models/user.js');

app.use(express.json());
app.post("/signup", async (req, res) => {
        const user = new User(req.body);
        //     firstName: "amulya",
        //     lastName: "vemu  ",
        //     email: "vemuamulya44@gmail.com",
        //     password: "amulya123",
        //     age: 23,
        //     gender: "female"
         
        try{
            await user.save();
            res.send("User created successfully");
        }catch(err){
            res.status(400).send("Error creating user");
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

 