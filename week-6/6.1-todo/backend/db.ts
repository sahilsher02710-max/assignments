import mongoose, { model, Schema } from "mongoose";

const todoSchema = new Schema({
    // _id: mongoose.Types.ObjectId,
    title: {
        type: String,
        required: true
    }
})

export const TodoModel = model("Todo", todoSchema);