const mongoose = require('mongoose');
const validator = require('validator');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');


const userSchema = new mongoose.Schema
({
    firstName: {
        type: String,
        required: true,
        maxlength: 50,
        minlength: 2
    },
    lastName: {
        type: String,
        required: true,
        maxlength: 50,
        minlength: 2
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        validate(value) {
            if (!validator.isEmail(value)) {
                throw new Error('Invalid email');
            }
        }
    },
    password: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
        min: 18,
    },
    gender: {
        type: String,
        enum : ['male', 'female', 'other'],
    },
    photoUrl: {
        type: String,
        default: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
        validate(value) {
            if (!validator.isURL(value)) {
                throw new Error('Invalid photo URL');
            }
        }
    },
    skills: {
        type: [String],
        default: []
    },
    about: {
        type: String,
        maxlength: 500,
        default: "write something about yourself"
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

userSchema.methods.getJwt = async function () {
    const user = this;
    const token = jwt.sign({ userId: user._id }, "Devtender@33&8", { expiresIn: "1h" });
    return token;
  };
userSchema.methods.isvalidPassword = async function (passwordInputByUser) {
  const user = this;
  const passwordHash = user.password;
  const isPasswordvalid = await bcrypt.compare(passwordInputByUser, passwordHash);
  return isPasswordvalid;
};

module.exports = mongoose.model('User', userSchema);

