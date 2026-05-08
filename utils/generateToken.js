
const jwt=require("jsonwebtoken")
function generateToken(user){
    try{
        let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        return token;
    }
    catch(err){
        return null;
    }
}

module.exports=generateToken;