const jwt = require('jsonwebtoken');
const userModel = require('../models/user');


function isUser(req,res,next){
    try{
        let head = req.headers.authorization;// Bearer token
        let token = head.split(" ")[1];
        let decoded = jwt.verify(token, process.env.JWT_SECRET);

        let user = userModel.findById(decoded.id);
        if (!user) {
            res.json({
                message: "user not found"
            })
            return;
        }
        req.userId=decoded.id;
        next();
    }
    catch(err){
        res.json({
            message:"invalid token"
        })
    }
}

module.exports=isUser;