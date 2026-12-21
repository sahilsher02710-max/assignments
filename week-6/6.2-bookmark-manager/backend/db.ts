import mongoose, { model, Schema } from "mongoose";

const bmSchema = new Schema({
    url: { type: String, required: true },
    category: { type: String, required: true },
}

)
export const bmModel = model("BM", bmSchema);