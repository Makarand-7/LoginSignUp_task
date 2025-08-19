const mongoose=require('mongoose')

const connection = async()=>{
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/task_users')
        console.log(`database connected Successfully ⭐✔️`)
    }
    catch(err){
        console.log(`databse connected unsuccessful ❌`)
        console.log(err)
        console.log(mongoose.connection.readyState)
    }
}

module.exports=connection();



