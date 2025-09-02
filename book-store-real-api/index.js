import express from 'express';
import { configDotenv } from 'dotenv';
import connectDB from './database/db.js';
import BookRoute from "./routes/book.route.js";
import AuthRoute from "./routes/user.route.js";

const app = express();
configDotenv();

app.use(express.json());

const port = process.env.PORT || 4000

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})

connectDB();

//Routes
app.use('/book', BookRoute);
app.use('/auth', AuthRoute);