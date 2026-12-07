const mongoose = require('mongoose');

const connectDB = async () => {
        await mongoose.connect("mongodb+srv://mohanbommakanti503_db_user:BvA6ccqbOETbNsNK@namastenodejs.bzaoocr.mongodb.net/")
};
 module.exports = connectDB;