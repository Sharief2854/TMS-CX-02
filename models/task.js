const mongoose = require("mongoose");

let taskSchema=new mongoose.Schema({
    task:String,
    time:String,
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }
});

let taskModel=mongoose.model("task",taskSchema);
module.exports=taskModel;