const express= require('express')
const mongoose=require('mongoose')
require('dotenv').config()

const app=express()
app.use(express.json())
let userSchema= mongoose.Schema({
            Name:{
                type:String,
                minlength:[3,"Minimum 3 character is required"],
                required:[true,"Name is Required"]
            },
            Age:{
                type:Number,
                required:[true,"Age is Required"],
                min:[16,"Age Must be Atleast 16"]
            },
            Email:{
                type:String,
                unique:[true,"Email is Already Registered"],
                required:[true,"Email is Required"]
            },
            Password:{
                type:String,
                unique:[true,"Password is Already Registered"],
                required:[true,"Password is Required"],
                minlength:[6,"Minimum 6 character is required"]
            }
},{timestamps:true})

let userModel=mongoose.model("users",userSchema)


//ENPOINTS
app.post('/register',(req,res)=>{

    let usercred=req.body;
    userModel.create(usercred)
    .then(()=>{res.send("User Registered")
      
    })
    .catch((err)=>{console.log(err)})
})

app.get('/users',(req,res)=>{
    userModel.find()
    .then((data)=>{res.send(data)})
    .catch((err)=>{console.log(err)})
})

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlas Database connected Successfully")
})
.catch((err)=>{
    console.log(err)
})

app.listen(process.env.port||2026,()=>{
      console.log("Server running on port")
})