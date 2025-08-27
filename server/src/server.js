import express from "express";
import dotenv from "dotenv/config";
import databaseConnection from "./database/database.js";

const app = express();

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

const connect = async () => {
    try {
        await databaseConnection(MONGO_URI);
        app.listen(PORT, () => {
            console.log("server running on port " + PORT)
        })
    } catch (error) {
        console.log(error.message)
    }
}

connect();