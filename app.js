const express = require('express');
const app = express();

app.use("/test",(req, res) => {
    res.send('Hello Server World!');
});
app.use("/user",(req, res) => {
    res.send('Hello user dashboard!');
});

app.listen(5533, () => {
    console.log('Server is running on port 5533');
});