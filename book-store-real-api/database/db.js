import mongoose from "mongoose";
import { configDotenv } from "dotenv";

configDotenv();

const MONGO_URL = process.env.MONGO_URL;

const connectDB = async () => {
    try {
        mongoose.connect(MONGO_URL);
        console.log("MongoDb connected Successfully!");
    } catch(err) {
        console.log(err, "Mondb connnection failed");
    }
}

export default connectDB;

