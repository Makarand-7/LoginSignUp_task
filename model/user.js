const mongoose =require ('mongoose')


const userSchema=new mongoose.Schema({
    userName:{
        type:String,
        required:true
    },

    userEmail:{
         type:String,
        required:true
    },

    userPass:{
         type:String,
        required:true
    },

    profilePic:{
         type:String,
        required:true
    }
})

module.exports=mongoose.model('User',userSchema)