import express from "express"
import dotenv  from "dotenv";

dotenv.config()

const Port = process.env.Port ||8000
const app= express()

app.get("/",(req,res)=>{
   res.send(new Date())

   
})
app.get("/users",(req,res)=>{
res.send({name:"ali",
    age:20,})
   
})





app.listen(Port,()=>{
    console.log(`backend is running on ${Port}`);
    
})