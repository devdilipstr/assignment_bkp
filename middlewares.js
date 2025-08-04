const jwt = require('jsonwebtoken')

const verifyToken = (req,res,next) =>{
    const authHeader = req.headers.authorization
    if(!authHeader || !authHeader.startsWith('Bearer')){
        return res.status(401).json({error:"Missing or Invalid Token"})
    }
    const token = authHeader.split(" ")[1]
    try {
        const decoded = jwt.verify(token,process.env.KEY)
        req.user=decoded
        next()
    } catch (e) {
        return res.status(403).json({error:`Token verification failed ${e}`})
    }
}

const authorizeRole = (...roles) =>{
    return (req,res,next) =>{
        const user = req.user
        if(!user|| !user.role){
            res.status(401).json({error:'Unauthorized:No user role found'})    
        }
        if(!roles.includes(user.role)){
            res.status(403).json({error:'Forbidden:Insufficient Role'})
        }
        next()
    }
}

module.exports = {
    verifyToken,authorizeRole
}