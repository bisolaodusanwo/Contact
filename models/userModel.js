const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: [true, "Please add a username"],
    },
    email: {
        type: String,
        required: [true, "Please add the user email address"],
        unique: [true, "Email address already in use"],
    },
    password: {
        type: String,
        required: [true, "Please add the user password"],
    },
    phone: {
        type: String,
        required: [true, "Please add a phone number"],
    }


},
{
    timestamps: true,
});



module.exports = mongoose.model("User", userSchema);