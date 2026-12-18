import express from "express"
import { TodoModel } from "./db";
import { MONGO_URL } from "./config";
import mongoose from "mongoose";
const app = express();
app.use(express.json())

app.post("/todo", async (req, res) => {

    const  title  = req.body.title;
    
    console.log("Request body:", req.body);
    console.log("Request body: not");

     if (!title) {
            return res.status(400).json({
                message: "Title is required"
            });
        }
    // create
    try{

        const todo = await TodoModel.create({ title })
        
        res.status(200).json({
            message: "successfully created"
        })
    }catch(e){
        res.status(500).json({
            message: e
        })
    }
})

app.get("/todos", async (req, res) => {
    // create

    const todos = await TodoModel.find()

    res.status(200).json({
        message: "successfully fetch",
        todos
    })
})

app.delete("/todo", async (req, res) => {
    const { title } = req.body;
    // create

    const todo = await TodoModel.findByIdAndDelete({ title })

    res.status(200).json({
        message: "successfully delete",
        todo
    })
})


async function  main() {
    await mongoose.connect(MONGO_URL);
    console.log("databse is connected")   
    app.listen(3000, () => console.log("...running"));
}

main();