const express = require("express");
const {userModel, todoModel} = require("./model")
const jwt = require("jsonwebtoken");
const { authMiddleware } = require("./middlewares");
const app = express();
app.use(express.json())
require('dotenv').config()

// create
app.post("/signup", async (req, res)=>{

    const username = req.body.username;
    const password = req.body.password;

    const isUserExists = await userModel.findOne({username, password});

    if(isUserExists){
        res.json({
            message: "User already exists!"
        })
        return;
    }

    const result = await userModel.create({
        username, 
        password
    })

    return res.status(200).json({
        message: "User added succesfully!",
        id: result._id
    })

})
app.post("/signin", async (req, res)=>{
    const username = req.body.username;
    const password = req.body.password;

    const isUserExists = await userModel.findOne({username, password});


    if(!isUserExists){
        return res.status(403).json({
            message: "Invalid credentials!"
        })
    }

    return res.status(200).json({
        token: jwt.sign(username, "jwtSuperSecretKey")
    })

})
app.post("/todo",authMiddleware, async (req, res)=>{
    const username = req.username;
    const title = req.body.title;
    const description = req.body.description;

    const userDetails = await userModel.findOne({
        username
    })

    console.log({userDetails})

    const userId = userDetails._id;

    const todo = await todoModel.create({
        title,
        description,
        userId
    })

    return res.status(200).json({"message": "Todo Added Successfully!", id: todo._id})
})



// Read
app.get("/todo", authMiddleware, async (req, res) => {

    // const todos = await tod
    const username = req.username;
    const userDetails = await userModel.findOne({username});
    const userId = userDetails._id

    console.log({userDetails})

    const todos = await todoModel.find({ userId: userId})

    console.log({todos})

    // if(!todos.length){
    //     return res.status(200).json({message: "No todos found!"})
    // }

    return res.status(200).json(todos)
})

// Update
app.put("/todo:id", (req, res)=>{

})

// Delete
app.delete("/todo", (req, res)=>{

})


app.get("/", (req, res)=>{
    return res.json({
        message: "App is running!!!"
    })
})
app.listen(3000, ()=>{
    console.log(`App is running on - http://localhost:3000`)
})