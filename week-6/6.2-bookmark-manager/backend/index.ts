import express from "express";
import { MONGO_URL, PORT } from "./config";
const app = express();
import cors from "cors";
import { bmModel } from "./db";
import mongoose from "mongoose";
app.use(cors({

}))
app.use(express.json());


app.post("/bm", async (req, res) => {

    try {

        const { url, category } = req.body;

        const data = await bmModel.create({
            url, category
        })

        res.status(201).json({
            message: "sucessfully created"
            , data
        })
    } catch (error) {
        res.status(500).json({
            message: "something went wrong"
        })
    }
})

app.get("/bms", async (req, res) => {
    try{

        const data = await bmModel.find()
        
        res.status(200).json({
            data
        })
    }catch(error){
        res.status(500).json({
            message:"Somthing went wrong"
        })
    }
})

app.delete("/bm/:id", async (req, res) => {
    // try{
    //     const { id } = req.body;
        
    //     const data = await bmModel.findBy
    //     res.json({
    //         status: 200,
    //         data
    //     })
    // }
})

async function main() {
    await mongoose.connect(MONGO_URL)
    console.log("sucessfully connected!")
    app.listen(PORT, () => {
        console.log("running on 3000")
    })
}


main();