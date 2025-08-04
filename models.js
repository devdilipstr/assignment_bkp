const mongoose  = require('mongoose')

const userSchema = new mongoose.Schema({
    email:{type:String,required:true},
    username:{type:String,required:true},
    password:{type:String,required:true},
    role:{
        type:String,
        enums:['admin','intern','volunteer'],
        required:true
    }
})

const User = mongoose.model('User', userSchema);
module.exports = { User };
