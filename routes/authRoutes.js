const express = require('express');
const userModel = require('../models/user');
const jwt = require('jsonwebtoken');
const generateToken = require('../utils/generateToken');

const router=express.Router();

router.post("/register",async (req,res)=>{
    try{
        let body = req.body;
        if(!body.email || !body.password || !body.name || !body.number){
            res.json({
                message: "some fields are missing"
            })
            return;
        }

        let user=await userModel.findOne({email:body.email})
        if(user){
            res.json({
                message:"user already exists"
            })
            return;
        }
        
        await userModel.create(body);
        res.json({
            message:"Registration success!!!!"
        })
    }
    catch(err){
        res.json({
            message:"server problem"
        })
    }
});


router.post("/login",async (req,res)=>{
    try{
        let body = req.body;
        if (!body.email || !body.password) {
            res.json({
                message: "emial or password is missing "
            })
            return;
        }
        let user = await userModel.findOne({ email: body.email });
        if (!user) {
            res.json({
                message: "user not registered"
            })
            return;
        }

        if (user.password != body.password) {
            res.json({
                message: "invalid details"
            })
            return;
        }
        // generate token
        let token=generateToken(user);
        if(!token){
            res.send({
                message:"try again"
            })
        }


        res.json({
            message: "login success",
            token:token
        })
    }
    catch(err){
        res.json({
            message: "server Error"
        })
    }
});

module.exports=router;

