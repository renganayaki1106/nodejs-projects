import mongoose from "mongoose";
import {v4 as uuvid4} from "uuid";

const userSchema = mongoose.Schema({

    _id: {
        type: String,
        default: uuvid4
    },
    username : {
        type: String,
        required:true,
        trim:true
    },
    email: {
        type: String,
        required: true,
        trim : true,
        unique: true,
        lowercase: true
    }, 
    phone: {
        type: Number,
        required: true,
        unique: true,
    },
    password: {
        type:String,
        required: true
    }

}, {
    timestamps: true,
    collection: "User",
    versionKey: false,
})

const User = mongoose.model("User", userSchema);

export default User;