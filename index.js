const dotenv = require('dotenv')
dotenv.config()


const express = require("express")

const app = express()
// let users =require("./mockData.json")
const Port = 8000
const fs = require("fs");
const mongoose = require("mongoose")



// schema 

// connection 
mongoose.connect(process.env.CONNECTION_STRING).then((res)=>console.log("mongo db connected")).catch((error)=>console.log("mongo error",error))

// model
// const userSchema = new mongoose.Schema({
//     first_name: {
//         type: String,
//         required:true,
//     },
//     last_name: {
//         type: String,
        
//     },
//     email: {
//         type: String,
//         required: true,
//         unique:true,
//     },
//     job_title: {
//         type: String,
        
//     }, gender: {
//         type: String,
        
//     }
    
// },{timestamps:true})
// const User = mongoose.model("user", userSchema)

app.use(express.urlencoded({extended:false}))
// app.use((req, res, next) => {
//     console.log("Hello middleware 1");
//     // req.myUserName = "swatisingh.dev"
//     // req.creditCardNumber = "7878979"
//     fs.appendFile("log.txt", `${Date.now()}:${req.ip } : ${req.method} :${req.path}\n`, (err,data) => {
    
//     next()
//     })
    
//     // return res.json({msg:"I am from middleware 1"})
// })
// app.use((req, res, next) => {
//     console.log("I am from middleware 2 ")
    
// next()
// })
// Routes :-

// app.get("/", (req,res) => {
// res.send("Hello i am Home page")
// })

// this used for mobile or any outher device
// app.get("/api/users", (req,res) => {
//   return res.json(users)
// })

// this is used for browser
app.get("/users", async(req, res) => {
    let alldbUsers = await User.find({})
    let html = `<ul>${alldbUsers.map(user=>`<li>${user.first_name},${user.email}</li>`).join("")}</ul>`
  res.send(html)
})

// to get all data or users
app.get("/api/users", async(req, res) => {
   let allUsers = await User.find({})
    // always add X before custom headers
    return res.status(200).json(allUsers)
})



// dainamic path parameters
// :id  :-> this is variable it might be any id

// user with it's id

app.post("/api/users", async(req, res) => {
    const body = req.body
    if (!body.first_name || !body.last_name || !body.job_title || !body.gender || !body.email) return res.status(404).json({ mag: "All fields require" })
    
    
    let result = await User.create({
    
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        gender: body.gender,
        job_title:body.job_title,
    })
    console.log(result)
     return res.status(201).json({msg:"Success"})
    // users.push({...body,id:users.length+1})
    // fs.writeFile("./mockData.json", JSON.stringify(users), (error, data) => {
    //     return res.status(201).json({ status: "pending",id:users.length });
    
    // })
    // console.log("Body",body)
})


app.route("/api/users/:id")
    .get(async(req, res) => {
        let user = await User.findById(req.params.id)
        if(!user) return res.status(404).json({Error:"User not found"})
        return res.json(user)
    })
    .patch(async(req, res) => {
    //   todo edit user with id
      let user = await User.findByIdAndUpdate(req.params.id)
        
    return res.status(200).json({status:"pending",user})
    })
    .delete(async(req, res) => {
        const id = await(req.params.id)
        
    //  users = users.filter((user) => user.id !== id)
    //   todo delete user with id
    // const id = Number(req.params.id)
        // const user = users.find((user) => user.id == id)
        let user = await User.findByIdAndDelete(req.params.id)
    return res.status(200).json({status:"success","delete":user})
    })





// app.get("/users/:id", (req, res) => {
//     const id = Number(req.params.id)
//     const user = users.find((user)=>user.id==id)
//     return res.json(user)
// })



// app.post("/users", (req, res) => {
//     // todo  posting the user
//     return res.json({status:"pending"})
// })
// app.patch("users/:id", (req,res) => {
//     //   todo edit user with id
//     return res.json({status:"pending"})
// })

// app.delete("users/:id", (req,res) => {
//     //   todo delete user with id
//     return res.json({status:"pending"})
// })
app.listen(Port,()=>console.log("server started on 8000"))