const express = require('express');
const app = express();

app.use("/test/777",(req, res) => {
    res.send({ firstName: "John", lastName: "Doe" }); 
});
app.patch("/test",(req, res) => {
    res.send('Hello Server World!');
});
app.get("/user",(req, res) => {
    res.send('Hello user!');
});

app.delete("/",(req, res) => {
    res.send('deleted successfully!');
});
app.put("/server/2",(req, res) => {
    res.send('Hello user dashboard!');
});
app.put("/client",(req, res) => {
    res.send({ firstName: "mohan", lastName: "krishna", age: 25 });
});

app.listen(5533, () => {
    console.log('Server is running on port 5533');
});