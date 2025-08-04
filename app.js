require('dotenv').config()
const express = require('express')
const app = express()
const {User} = require('./models')
const mongoose= require('mongoose')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const {authorizeRole,verifyToken} = require('./middlewares')
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)

// generate sample token
// const payload = {
//     userId: '688e4d56ddc259bec68deb10',
//     role: 'admin',
//   };

// console.log(jwt.sign(payload,process.env.KEY,{expiresIn:'1h'}))

const hashThePassword = async (password,saltRound)=>{
    const toreturn= await bcrypt.hash(password,saltRound)
    return toreturn
}

app.post('/user',async (req,res)=>{
    const {email,username,password,role} = req.body
    try {
        const hashedPassword = await hashThePassword(password,12)
        const user = await User.create({email,username,password:hashedPassword,role})
        return res.status(201).json(user)
    } catch (e) {
        return res.status(500).json({"error":e.message})
    }   
})

app.get('/user',verifyToken,authorizeRole('admin'),async (req,res)=>{
    try {
        const query = {}
        const authkey = req.params.auth
        const allowedField = ['email','username','role','_id']
        for(const field of allowedField){
            if(req.query[field]){
                query[field] = req.query[field]
            }
        } 
    
        const users=  await User.find(query)    

        const sanitized = users.map(user => {
            const obj = user.toObject()
            delete obj.password
            return obj;
        });

        res.status(200).json(sanitized);

    } catch (e) {
        console.log("error")
        return res.status(500).json({"error":e.message})
    }
})

app.listen(3000,()=>{
    console.log("server is running")
})