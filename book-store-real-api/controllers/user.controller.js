import User from "../models/user.js";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {
    try {

        const { username, email, phone, password } = req.body;

        if (!username || !email || !phone || !password) {
            res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        const existingUser = await User.findOne({ $or: [{ username }, { email }, { phone }] })

        if (existingUser) {
            res.status(400).json({
                success: false,
                message: "User already exists"
            })
        }

        //hash password
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const newUser = await new User({
            username,
            email,
            phone,
            password: hashPassword
        })

        const saveUser = await newUser.save();

        if (saveUser) {
            res.status(200).json({
                success: true,
                message: "User resgisted successfully",
                user: saveUser
            })
        } else {
            res.status(404).json({
                success: false,
                message: ", Please try again"
            })
        }

    } catch (err) {
        console.log("Error creating a User", err.message);
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: err.message
        })
    }


}

export const login = async (req,res) => {
    try{
        const {email, password} = req.body;

        if(!email || !password) {
            return res.status(400).json({
                success:false,
                message:"Email and Password is required"
            })
        }

        const existingUser = await User.findOne({email});

        if(!existingUser) {
          res.status(404).json({
            success:false,
            message:"User does not exist"
          })
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if(!isPasswordMatch) {
            return res.status(400).json({
                success:false,
                message:"Invalid password"
            })
        }
        
    }catch(err){
        console.log("Error in login", err);
        res.status(500).json({
            success:false,
            message:"Login Failed",
            err:err.message
        })
    }
}