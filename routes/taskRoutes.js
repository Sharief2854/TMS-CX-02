const express = require('express');
const taskModel = require('../models/task');
const router=express.Router();

router.post("/add",async (req,res)=>{
    let body=req.body;
    let userId=req.userId;
    // validate
    await taskModel.create({...body,userId});
    res.json({
        message:"task added!"
    })
});

router.get("/",async (req,res)=>{
    let userId=req.userId;
    let result=await taskModel.find({userId:userId});
    res.json(result);
})

module.exports = router;