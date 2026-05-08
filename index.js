require("dotenv").config();

let express=require('express');
let cors = require("cors");
const connectDB = require('./config/db');
const userRouter=require('./routes/authRoutes');
const taskRouter=require('./routes/taskRoutes');
const isUser = require("./middlewares/auth");

connectDB();

let app=express();   




app.use(express.json());
app.use(cors());
app.use("/user",userRouter);
app.use("/task",isUser, taskRouter);




app.get("/",(req,res)=>{
    res.send("home");
});

app.listen(process.env.PORT,()=>{
    console.log("server is running in the port 5000");
})

