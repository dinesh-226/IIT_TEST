import User from "../models/user.js";
import bcrypt from "bcryptjs";


import generateToken from "../utils/generateToken.js";

export const  registerUser = async (req, res)=>{
    try{
        const{name,email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                success: false,
                message:"fill the field"
        
            })
        }

        const exists = await User.findOne({email})
        if(exists){
            return res.status(400).json({
                success:false,
                message : "already exist"
            })
        }

         const hashed = await bcrypt.hash(password, 10);


        const user = await User.create({name, email, password:hashed})

        res.status(201).json({
            success: true,
            data:{
                id: user.id,
                name: user.name,
                email:user.email,
                token: generateToken(user)
            }
        })
    }
    catch(err){
          console.error(err);
    }
}

export const loginUser = async (req,res,next)=>{
       try{
           const{email,password} = req.body

           if(!email || !password){
            return res.status(401).json({
                sucess: false,
                message :"Please enter your credentials",
            })
           }

           const user = await User.findOne({email})
           if(!user){
                    return res.status(401).json({
                        success: false,
                        message: "User does not exist. please create an acccount first",
                    })
           }

           const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ msg: "Invalid credentials" });

           res.json({
            success: true,
            data:{
                id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user)
            }
           })
       }catch(err){
           console.error(err);
       }
}
