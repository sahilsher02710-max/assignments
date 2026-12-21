import express from "express"
import { TodoModel } from "./db";
import { MONGO_URL } from "./config";
import mongoose from "mongoose";
const app = express();
app.use(express.json())
import cors from "cors";
app.use(cors({
  origin: "http://localhost:3000",
}));

app.post("/todo", async (req, res) => {

    const title = req.body.title;

    console.log("Request body:", req.body);

    if (!title) {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    // create

    const todo = await TodoModel.create({ title })

    res.status(200).json({
        message: "successfully created"
    })
})

app.get("/todos", async (req, res) => {
    // create

    const todos = await TodoModel.find()

    res.status(200).json({
        message: "successfully fetch",
        todos
    })
})

app.delete("/todo/:id", async (req, res) => {
    // create

    try {
        const todo = await TodoModel.findByIdAndDelete(req.params.id);

        if (!todo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json({
            message: "Successfully deleted",
            todo
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid todo ID"
        });
    }
})

app.patch("/todo/:id", async (req, res) => {
    const { title } = req.body;
    try {
        const todo = await TodoModel.findByIdAndUpdate(
            req.params.id,
            { title },
            { new: true }
        );
        if (!todo) {
            return res.status(404).json({
                message: "Todo not found"
            })
        }
        res.status(200).json({
            message: "succuessfully updated",
            todo
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid todo Id or update data"
        })
    }
})

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("databse is connected")
    app.listen(3001, () => console.log("...running"));
}

main();