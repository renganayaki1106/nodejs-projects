import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";


const bookSchema = mongoose.Schema({
    _id: {
        type: String,
        default: uuidv4
    },
    title: {
        type: String,
        required: true,
        uniqe : true,
        trim : true
    },
    author: {
        type: String,
        required: true,
        trim : true
    },
}, {
    timestamps: true,
    versionKey: false,
    collection: "Book"
})

const Book = mongoose.model("Book", bookSchema);

export default Book;