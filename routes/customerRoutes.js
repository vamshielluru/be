let express = require("express");
const userModel = require("../models/userModel");
let jwt = require("jsonwebtoken");

let router = express.Router();

router.get("/",(req,res)=>{
    res.send("customer Route");
});

router.post("/register",async (req,res)=>{
    let data = req.body;
    data.role = "customer";
    console.log(data);
    try{    
        let result = await userModel.findOne({email:data.email})
        if(result){
            res.status(400).json({
                message:"email already exists"
            })
            return;
        }
        result = await userModel.create(data);
        res.status(201).json({
            message: "successfully registered"
        });
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            message:"something went wrong pls try later"
        });
    }
})

router.post("/login",async (req,res)=>{
    let data=req.body;
    try{
        let result = await userModel.findOne({email:data.email})
        if(!result){
            res.status(401).json({
                message:"Invalid email"
            })
        }
        //console.log(result);
        if(result.password !== data.password){
            return res.status(401).json({
                message: "Invalid password"
            });
        }
        let token = jwt.sign({id:result._id,role:result.role},process.env.JWT_SECRET,{expiresIn : "1d"});
        res.status(200).json({
            message: " login successfull",
            token: token
        });
    }
    catch(err){
        res.status(500).json({
            message:"something went wrong"
        });
    }
})

module.exports= router;