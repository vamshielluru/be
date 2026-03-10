const mongoose = require("mongoose")

let userSchema = mongoose.Schema({
    name:String,
    email:String,
    number:String,
    password:String,
    role:String
})

let userModel = mongoose.model("user", userSchema);

module.exports = userModel;