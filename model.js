const mongoose = require("mongoose");
require("dotenv").config()

mongoose.connect(process.env.URI).then(()=>{
    console.log(`DB connection to - ${process.env.URI}`)
})

const userSchema = new mongoose.Schema({
    username: String,
    password: String,
})

const todoSchema = new mongoose.Schema({
    title: String,
    description: String,
    userId: mongoose.Types.ObjectId,                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      
})

const userModel = mongoose.model("users", userSchema);
const todoModel = mongoose.model("todos", todoSchema);

module.exports = {
    userModel,
    todoModel
}